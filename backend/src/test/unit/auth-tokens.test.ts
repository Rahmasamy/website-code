import {
    computeRefreshExpiry,
    generateRefreshToken,
    hashToken,
    isWithinReuseGrace,
    otpHashesMatch,
} from "../../app/auth/utils";
import {toMs} from "../../pkg/utils/time";

describe("refresh token helpers", () => {
    it("generates long, unique, URL-safe opaque tokens", () => {
        const tokens = new Set(Array.from({length: 100}, () => generateRefreshToken()));

        expect(tokens.size).toBe(100);
        for (const token of tokens) {
            expect(token).toMatch(/^[A-Za-z0-9_-]{43}$/);
        }
    });

    it("hashes deterministically to 64 hex chars without exposing the token", () => {
        const token = generateRefreshToken();

        expect(hashToken(token)).toMatch(/^[0-9a-f]{64}$/);
        expect(hashToken(token)).toBe(hashToken(token));
        expect(hashToken(token)).not.toContain(token);
        expect(otpHashesMatch(hashToken(token), hashToken(token))).toBe(true);
    });
});

describe("computeRefreshExpiry (sliding with absolute cap)", () => {
    const now = new Date("2026-01-01T00:00:00.000Z");

    it("slides by the configured lifetime when far from the cap", () => {
        const cap = new Date("2026-01-31T00:00:00.000Z");

        expect(computeRefreshExpiry(now, cap, toMs(7, "d")).toISOString()).toBe("2026-01-08T00:00:00.000Z");
    });

    it("never exceeds the family's absolute expiry", () => {
        const cap = new Date("2026-01-03T00:00:00.000Z");

        expect(computeRefreshExpiry(now, cap, toMs(7, "d"))).toEqual(cap);
    });
});

describe("isWithinReuseGrace", () => {
    const usedAt = new Date("2026-01-01T00:00:00.000Z");

    it("tolerates a parallel refresh inside the grace window", () => {
        expect(isWithinReuseGrace(usedAt, new Date("2026-01-01T00:00:10.000Z"), toMs(20, "s"))).toBe(true);
    });

    it("treats a later reuse as theft", () => {
        expect(isWithinReuseGrace(usedAt, new Date("2026-01-01T00:00:21.000Z"), toMs(20, "s"))).toBe(false);
    });
});
