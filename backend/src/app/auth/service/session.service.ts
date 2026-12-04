import {Knex} from "knex";
import {inject, injectable} from "tsyringe";
import {randomUUID} from "node:crypto";
import {TOKENS} from "../../../lib/di/tokens";
import {env} from "../../../lib/config/env";
import type {Logger} from "../../../lib/logger/logger";
import {NotAuthenticatedError} from "../../../lib/auth/errors";
import {addDuration, nowUtc} from "../../../pkg/utils/time";
import {User} from "../../user/entity/user.entity";
import {UserService} from "../../user/service/user.service";
import {RefreshTokenRepository} from "../repository/refresh-token.repo";
import {RefreshTokenRevokedReason} from "../enums";
import {
    computeRefreshExpiry,
    createAccessToken,
    generateRefreshToken,
    hashToken,
    isWithinReuseGrace,
} from "../utils";

export interface SessionTokens {
    accessToken: string;
    refreshToken: string;
    /** When the refresh token (and the session hint cookie) expires. */
    refreshExpiresAt: Date;
}

/** Sessions: access JWT + rotating opaque refresh tokens grouped in families (ADR-0013). */
@injectable()
export class SessionService {
    constructor(
        @inject(TOKENS.RefreshTokenRepository) private readonly refreshTokenRepository: RefreshTokenRepository,
        @inject(TOKENS.UserService) private readonly userService: UserService,
        @inject(TOKENS.Db) private readonly db: Knex,
        @inject(TOKENS.Logger) private readonly logger: Logger,
    ) {}

    /** Starts a new session family for the user. */
    async start(user: User, trx?: Knex.Transaction): Promise<SessionTokens> {
        const now = nowUtc();
        const familyExpiresAt = addDuration(now, env.auth.refreshAbsoluteTtlMs);
        const tokens = await this.issueRefreshToken(user, randomUUID(), now, familyExpiresAt, trx);
        this.logger.info("Session started", {userId: user.id});
        return tokens;
    }

    /**
     * Rotates a refresh token. The presented row is locked so concurrent rotations are serialized.
     * A token used again after the grace window revokes its whole family (reuse detection).
     */
    async rotate(rawRefreshToken: unknown): Promise<SessionTokens> {
        if (typeof rawRefreshToken !== "string" || rawRefreshToken.length === 0) {
            throw new NotAuthenticatedError();
        }
        const tokenHash = hashToken(rawRefreshToken);

        const outcome = await this.db.transaction(async (trx) => {
            const now = nowUtc();
            const current = await this.refreshTokenRepository.findByHashForUpdate(tokenHash, trx);
            if (!current || current.revokedAt || current.isExpired(now)) {
                return {kind: "rejected" as const};
            }
            if (current.usedAt) {
                if (isWithinReuseGrace(current.usedAt, now, env.auth.refreshReuseGraceMs)) {
                    return {kind: "rejected" as const};
                }
                await this.refreshTokenRepository.revokeFamily(current.familyId, RefreshTokenRevokedReason.REUSE_DETECTED, now, trx);
                return {kind: "reuse" as const, userId: current.userId, familyId: current.familyId};
            }

            const user = await this.userService.findActiveById(current.userId);
            if (!user) {
                await this.refreshTokenRepository.revokeFamily(current.familyId, RefreshTokenRevokedReason.LOGOUT, now, trx);
                return {kind: "rejected" as const};
            }
            await this.refreshTokenRepository.markUsed(current.id, now, trx);
            const tokens = await this.issueRefreshToken(user, current.familyId, now, current.familyExpiresAt, trx);
            return {kind: "rotated" as const, tokens};
        });

        if (outcome.kind === "reuse") {
            this.logger.warn("Refresh token reuse detected; session family revoked", {
                userId: outcome.userId,
                familyId: outcome.familyId,
            });
        }
        if (outcome.kind !== "rotated") {
            throw new NotAuthenticatedError();
        }
        return outcome.tokens;
    }

    /** Revokes the family of the presented token (logout). Unknown or missing tokens are ignored. */
    async revokeByToken(rawRefreshToken: unknown): Promise<void> {
        if (typeof rawRefreshToken !== "string" || rawRefreshToken.length === 0) {
            return;
        }
        const token = await this.refreshTokenRepository.findByHash(hashToken(rawRefreshToken));
        if (token) {
            await this.refreshTokenRepository.revokeFamily(token.familyId, RefreshTokenRevokedReason.LOGOUT, nowUtc());
            this.logger.info("Session ended", {userId: token.userId});
        }
    }

    async revokeAllForUser(userId: number, reason: RefreshTokenRevokedReason, trx?: Knex.Transaction): Promise<void> {
        await this.refreshTokenRepository.revokeAllForUser(userId, reason, nowUtc(), trx);
        this.logger.info("All sessions revoked", {userId, reason});
    }

    private async issueRefreshToken(
        user: User,
        familyId: string,
        now: Date,
        familyExpiresAt: Date,
        trx?: Knex.Transaction,
    ): Promise<SessionTokens> {
        const refreshToken = generateRefreshToken();
        const refreshExpiresAt = computeRefreshExpiry(now, familyExpiresAt, env.auth.refreshTtlMs);
        await this.refreshTokenRepository.create({
            userId: user.id,
            familyId,
            tokenHash: hashToken(refreshToken),
            expiresAt: refreshExpiresAt,
            familyExpiresAt,
            createdAt: now,
        }, trx);
        return {
            accessToken: createAccessToken({userId: user.id, email: user.email, role: user.systemRole}),
            refreshToken,
            refreshExpiresAt,
        };
    }
}
