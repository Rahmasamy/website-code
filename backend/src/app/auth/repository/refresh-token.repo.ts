import {Knex} from "knex";
import {inject, injectable} from "tsyringe";
import {TOKENS} from "../../../lib/di/tokens";
import {RefreshToken} from "../entity/refresh-token.entity";
import {RefreshTokenRevokedReason} from "../enums";
import {REFRESH_TOKENS_TABLE} from "../constants";

const REFRESH_TOKEN_COLUMNS: string[] = [
    "id", "user_id", "family_id", "token_hash", "expires_at", "family_expires_at",
    "used_at", "revoked_at", "revoked_reason", "created_at",
];

interface RefreshTokenRow {
    id: number;
    user_id: number;
    family_id: string;
    token_hash: string;
    expires_at: Date;
    family_expires_at: Date;
    used_at: Date | null;
    revoked_at: Date | null;
    revoked_reason: RefreshTokenRevokedReason | null;
    created_at: Date;
}

function toEntity(row: RefreshTokenRow): RefreshToken {
    return new RefreshToken({
        id: row.id,
        userId: row.user_id,
        familyId: row.family_id,
        tokenHash: row.token_hash,
        expiresAt: row.expires_at,
        familyExpiresAt: row.family_expires_at,
        usedAt: row.used_at,
        revokedAt: row.revoked_at,
        revokedReason: row.revoked_reason,
        createdAt: row.created_at,
    });
}

@injectable()
export class RefreshTokenRepository {
    constructor(@inject(TOKENS.Db) private readonly db: Knex) {}

    async create(
        data: {userId: number; familyId: string; tokenHash: string; expiresAt: Date; familyExpiresAt: Date; createdAt: Date},
        trx?: Knex.Transaction,
    ): Promise<void> {
        await (trx ?? this.db)(REFRESH_TOKENS_TABLE).insert({
            user_id: data.userId,
            family_id: data.familyId,
            token_hash: data.tokenHash,
            expires_at: data.expiresAt,
            family_expires_at: data.familyExpiresAt,
            used_at: null,
            revoked_at: null,
            revoked_reason: null,
            created_at: data.createdAt,
        });
    }

    /** Locks the row for the rest of the transaction so concurrent rotations are serialized. */
    async findByHashForUpdate(tokenHash: string, trx: Knex.Transaction): Promise<RefreshToken | undefined> {
        const row: RefreshTokenRow | undefined = await trx(REFRESH_TOKENS_TABLE)
            .select(REFRESH_TOKEN_COLUMNS)
            .where("token_hash", tokenHash)
            .forUpdate()
            .first();
        return row ? toEntity(row) : undefined;
    }

    async findByHash(tokenHash: string): Promise<RefreshToken | undefined> {
        const row: RefreshTokenRow | undefined = await this.db(REFRESH_TOKENS_TABLE)
            .select(REFRESH_TOKEN_COLUMNS)
            .where("token_hash", tokenHash)
            .first();
        return row ? toEntity(row) : undefined;
    }

    async markUsed(id: number, now: Date, trx: Knex.Transaction): Promise<void> {
        await trx(REFRESH_TOKENS_TABLE).where("id", id).update({used_at: now});
    }

    async revokeFamily(familyId: string, reason: RefreshTokenRevokedReason, now: Date, trx?: Knex.Transaction): Promise<void> {
        await (trx ?? this.db)(REFRESH_TOKENS_TABLE)
            .where("family_id", familyId)
            .whereNull("revoked_at")
            .update({revoked_at: now, revoked_reason: reason});
    }

    async revokeAllForUser(userId: number, reason: RefreshTokenRevokedReason, now: Date, trx?: Knex.Transaction): Promise<void> {
        await (trx ?? this.db)(REFRESH_TOKENS_TABLE)
            .where("user_id", userId)
            .whereNull("revoked_at")
            .update({revoked_at: now, revoked_reason: reason});
    }
}
