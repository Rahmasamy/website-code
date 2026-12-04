import {Knex} from "knex";
import {inject, injectable} from "tsyringe";
import {TOKENS} from "../../../lib/di/tokens";
import {env} from "../../../lib/config/env";
import type {Logger} from "../../../lib/logger/logger";
import {addDuration, nowUtc} from "../../../pkg/utils/time";
import {AuthOtpRepository} from "../repository/auth-otp.repo";
import {OtpPurpose} from "../enums";
import {InvalidOTPError, OtpLockedError} from "../errors";
import {generateOTP, hashOTP, otpHashesMatch} from "../utils";

const OTP_TTL_MS: Record<OtpPurpose, () => number> = {
    [OtpPurpose.EMAIL_VERIFICATION]: () => env.auth.emailVerificationOtpTtlMs,
    [OtpPurpose.PASSWORD_RESET]: () => env.auth.passwordResetOtpTtlMs,
};

/** One-time codes for email verification and password reset: hashed, single use, expiring, attempt-limited. */
@injectable()
export class OtpService {
    constructor(
        @inject(TOKENS.AuthOtpRepository) private readonly otpRepository: AuthOtpRepository,
        @inject(TOKENS.Logger) private readonly logger: Logger,
    ) {}

    ttlMs(purpose: OtpPurpose): number {
        return OTP_TTL_MS[purpose]();
    }

    /** Issues a new code (superseding older ones) and returns the raw code to be emailed. */
    async issue(userId: number, purpose: OtpPurpose, trx?: Knex.Transaction): Promise<string> {
        const now = nowUtc();
        const otp = generateOTP();
        await this.otpRepository.invalidateActive(userId, purpose, now, trx);
        await this.otpRepository.create({
            userId,
            purpose,
            otpHash: hashOTP(otp),
            expiresAt: addDuration(now, this.ttlMs(purpose)),
            createdAt: now,
        }, trx);
        return otp;
    }

    /**
     * Verifies and consumes a code inside the caller's transaction. Wrong codes count toward the
     * attempt limit (recorded outside the transaction so a rollback cannot undo them).
     */
    async consume(userId: number, purpose: OtpPurpose, otp: string, trx: Knex.Transaction): Promise<void> {
        const now = nowUtc();
        const code = await this.otpRepository.findLatestActive(userId, purpose, trx);
        if (!code || code.isExpired(now)) {
            throw new InvalidOTPError();
        }
        if (code.failedAttempts >= env.auth.otpMaxAttempts) {
            throw new OtpLockedError();
        }
        if (!otpHashesMatch(hashOTP(otp), code.otpHash)) {
            const attempts = await this.otpRepository.incrementFailedAttempts(code.id);
            if (attempts >= env.auth.otpMaxAttempts) {
                // The code stays locked (not invalidated) so later attempts keep returning OTP_LOCKED
                // until the user requests a new code, which supersedes it.
                this.logger.warn("OTP locked after too many attempts", {userId, purpose});
                throw new OtpLockedError();
            }
            throw new InvalidOTPError();
        }
        if (!(await this.otpRepository.markConsumed(code.id, now, trx))) {
            throw new InvalidOTPError();
        }
    }
}
