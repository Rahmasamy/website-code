import {RefreshTokenRevokedReason} from "../enums";

export class RefreshToken {
    id: number;
    userId: number;
    familyId: string;
    tokenHash: string;
    expiresAt: Date;
    familyExpiresAt: Date;
    usedAt: Date | null;
    revokedAt: Date | null;
    revokedReason: RefreshTokenRevokedReason | null;
    createdAt: Date;

    constructor(data: Partial<RefreshToken>) {
        this.id = data.id!;
        this.userId = data.userId!;
        this.familyId = data.familyId!;
        this.tokenHash = data.tokenHash!;
        this.expiresAt = data.expiresAt!;
        this.familyExpiresAt = data.familyExpiresAt!;
        this.usedAt = data.usedAt ?? null;
        this.revokedAt = data.revokedAt ?? null;
        this.revokedReason = data.revokedReason ?? null;
        this.createdAt = data.createdAt!;
    }

    isExpired(now: Date): boolean {
        return this.expiresAt <= now || this.familyExpiresAt <= now;
    }
}
