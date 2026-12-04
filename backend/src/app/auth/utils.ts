import bcrypt from 'bcrypt';
import jwt, {SignOptions} from "jsonwebtoken";
import crypto from "crypto";
import {env} from "../../lib/config/env";
import {SystemRole} from "../user/enums";
import {REFRESH_TOKEN_BYTES, TOKEN_HASH_ALGORITHM, TOKEN_HASH_ENCODING} from "./constants";

export const OTP_LENGTH = 6;
const OTP_MIN = 10 ** (OTP_LENGTH - 1);
const OTP_MAX_EXCLUSIVE = 10 ** OTP_LENGTH;
const REFRESH_TOKEN_ENCODING = "base64url";

export interface JwtPayload {
    userId: number;
    email: string;
    role: SystemRole;
}

export async function hashPassword(password: string): Promise<string> {
    return bcrypt.hash(password, env.auth.bcryptSaltRounds);
}

export function comparePassword(passwordInput: string, hashedPassword: string): Promise<boolean> {
    return bcrypt.compare(passwordInput, hashedPassword);
}

/** Short-lived, stateless access token (JWT). */
export function createAccessToken(payload: JwtPayload): string {
    const claims: JwtPayload = {userId: payload.userId, email: payload.email, role: payload.role};
    const options: SignOptions = {expiresIn: env.auth.accessTtlSeconds};
    return jwt.sign(claims, env.auth.accessSecret, options);
}

export function verifyAccessToken(token: string): JwtPayload {
    return jwt.verify(token, env.auth.accessSecret) as JwtPayload;
}

/** Opaque refresh token (256 bits of randomness). Only its hash is stored. */
export function generateRefreshToken(): string {
    return crypto.randomBytes(REFRESH_TOKEN_BYTES).toString(REFRESH_TOKEN_ENCODING);
}

/** SHA-256 hex digest used to store OTPs and refresh tokens without keeping the raw value. */
export function hashToken(value: string): string {
    return crypto.createHash(TOKEN_HASH_ALGORITHM).update(value).digest(TOKEN_HASH_ENCODING);
}

export function generateOTP(): string {
    return crypto.randomInt(OTP_MIN, OTP_MAX_EXCLUSIVE).toString();
}

export function hashOTP(otp: string): string {
    return hashToken(otp);
}

/** Constant-time comparison of two hex hashes. */
export function otpHashesMatch(a: string, b: string): boolean {
    const left = Buffer.from(a, TOKEN_HASH_ENCODING);
    const right = Buffer.from(b, TOKEN_HASH_ENCODING);
    return left.length === right.length && crypto.timingSafeEqual(left, right);
}

/** Sliding expiry for a new refresh token, never beyond the family's absolute cap. */
export function computeRefreshExpiry(now: Date, familyExpiresAt: Date, slidingTtlMs: number): Date {
    const sliding = new Date(now.getTime() + slidingTtlMs);
    return sliding < familyExpiresAt ? sliding : familyExpiresAt;
}

/** True when a reused token was rotated recently enough to be a parallel request, not theft. */
export function isWithinReuseGrace(usedAt: Date, now: Date, graceMs: number): boolean {
    return now.getTime() - usedAt.getTime() <= graceMs;
}
