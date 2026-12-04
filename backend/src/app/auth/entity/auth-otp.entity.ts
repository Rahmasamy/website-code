import {OtpPurpose} from "../enums";

export class AuthOtp {
    id: number;
    userId: number;
    purpose: OtpPurpose;
    otpHash: string;
    failedAttempts: number;
    expiresAt: Date;
    consumedAt: Date | null;
    invalidatedAt: Date | null;
    createdAt: Date;

    constructor(data: Partial<AuthOtp>) {
        this.id = data.id!;
        this.userId = data.userId!;
        this.purpose = data.purpose!;
        this.otpHash = data.otpHash!;
        this.failedAttempts = data.failedAttempts ?? 0;
        this.expiresAt = data.expiresAt!;
        this.consumedAt = data.consumedAt ?? null;
        this.invalidatedAt = data.invalidatedAt ?? null;
        this.createdAt = data.createdAt!;
    }

    isExpired(now: Date): boolean {
        return this.expiresAt <= now;
    }
}
