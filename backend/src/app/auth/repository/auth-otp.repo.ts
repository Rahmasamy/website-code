import {Knex} from "knex";
import {inject, injectable} from "tsyringe";
import {TOKENS} from "../../../lib/di/tokens";
import {AuthOtp} from "../entity/auth-otp.entity";
import {OtpPurpose} from "../enums";
import {AUTH_OTPS_TABLE} from "../constants";

const AUTH_OTP_COLUMNS: string[] = [
    "id", "user_id", "purpose", "otp_hash", "failed_attempts", "expires_at", "consumed_at", "invalidated_at", "created_at",
];

interface AuthOtpRow {
    id: number;
    user_id: number;
    purpose: OtpPurpose;
    otp_hash: string;
    failed_attempts: number;
    expires_at: Date;
    consumed_at: Date | null;
    invalidated_at: Date | null;
    created_at: Date;
}

function toEntity(row: AuthOtpRow): AuthOtp {
    return new AuthOtp({
        id: row.id,
        userId: row.user_id,
        purpose: row.purpose,
        otpHash: row.otp_hash,
        failedAttempts: row.failed_attempts,
        expiresAt: row.expires_at,
        consumedAt: row.consumed_at,
        invalidatedAt: row.invalidated_at,
        createdAt: row.created_at,
    });
}

@injectable()
export class AuthOtpRepository {
    constructor(@inject(TOKENS.Db) private readonly db: Knex) {}

    async create(
        data: {userId: number; purpose: OtpPurpose; otpHash: string; expiresAt: Date; createdAt: Date},
        trx?: Knex.Transaction,
    ): Promise<void> {
        await (trx ?? this.db)(AUTH_OTPS_TABLE).insert({
            user_id: data.userId,
            purpose: data.purpose,
            otp_hash: data.otpHash,
            failed_attempts: 0,
            expires_at: data.expiresAt,
            consumed_at: null,
            invalidated_at: null,
            created_at: data.createdAt,
        });
    }

    /** Invalidates every still-usable code of this purpose (a new code supersedes older ones). */
    async invalidateActive(userId: number, purpose: OtpPurpose, now: Date, trx?: Knex.Transaction): Promise<void> {
        await (trx ?? this.db)(AUTH_OTPS_TABLE)
            .where({user_id: userId, purpose})
            .whereNull("consumed_at")
            .whereNull("invalidated_at")
            .update({invalidated_at: now});
    }

    /** The newest code of this purpose that was neither consumed nor invalidated (may be expired). */
    async findLatestActive(userId: number, purpose: OtpPurpose, trx?: Knex.Transaction): Promise<AuthOtp | undefined> {
        const row: AuthOtpRow | undefined = await (trx ?? this.db)(AUTH_OTPS_TABLE)
            .select(AUTH_OTP_COLUMNS)
            .where({user_id: userId, purpose})
            .whereNull("consumed_at")
            .whereNull("invalidated_at")
            .orderBy("id", "desc")
            .first();
        return row ? toEntity(row) : undefined;
    }

    /** Atomically records a wrong attempt and returns the new count. */
    async incrementFailedAttempts(id: number): Promise<number> {
        const [row] = await this.db(AUTH_OTPS_TABLE)
            .where("id", id)
            .increment("failed_attempts", 1)
            .returning(["failed_attempts"]);
        return Number(row.failed_attempts);
    }

    /** Consumes the code once. Returns false if it was already consumed or invalidated (concurrent use). */
    async markConsumed(id: number, now: Date, trx?: Knex.Transaction): Promise<boolean> {
        const updated = await (trx ?? this.db)(AUTH_OTPS_TABLE)
            .where("id", id)
            .whereNull("consumed_at")
            .whereNull("invalidated_at")
            .update({consumed_at: now});
        return updated > 0;
    }
}
