import path from 'path';
import {config} from 'dotenv';
import {z} from 'zod';
import {DURATION_PATTERN, durationToMs, durationToSeconds} from '../../pkg/utils/time';
import {LOG_LEVELS} from '../logger/log-levels';

// Loads backend/.env. Variables already present in the process (e.g. from .env.test) are not overridden.
config({path: path.resolve(__dirname, '../../../.env'), quiet: true});

const MIN_BCRYPT_ROUNDS = 4;
const MAX_BCRYPT_ROUNDS = 15;

// Every variable is required: no fallback defaults. The app refuses to start if any is missing or invalid.
const requiredString = z.string().trim().min(1);
const port = z.coerce.number().int().min(1).max(65535);
const positiveInt = z.coerce.number().int().positive();
const duration = z.string().trim().regex(DURATION_PATTERN, 'must look like 30s, 15m, 1h or 7d');

const schema = z.object({
    NODE_ENV: z.enum(['development', 'test', 'production']),
    PORT: port,
    CORS_ORIGINS: requiredString,
    JSON_BODY_LIMIT: requiredString,
    // Number of reverse proxies in front of the app (0 locally, 1 behind nginx). Needed for correct client IPs in rate limits.
    TRUST_PROXY_HOPS: z.coerce.number().int().min(0),

    DB_HOST: requiredString,
    DB_PORT: port,
    DB_USERNAME: requiredString,
    DB_PASSWORD: requiredString,
    DB_NAME: requiredString,
    DB_POOL_MAX: positiveInt,
    DB_MIGRATION_DIRECTORY: requiredString,
    DB_MIGRATION_EXTENSION: requiredString,

    ACCESS_SECRET: requiredString,
    ACCESS_EXPIRES_IN: duration,
    REFRESH_EXPIRES_IN: duration,
    REFRESH_ABSOLUTE_TTL: duration,
    REFRESH_REUSE_GRACE: duration,
    BCRYPT_SALT_ROUNDS: z.coerce.number().int().min(MIN_BCRYPT_ROUNDS).max(MAX_BCRYPT_ROUNDS),
    PASSWORD_RESET_OTP_TTL: duration,
    EMAIL_VERIFICATION_OTP_TTL: duration,
    OTP_MAX_ATTEMPTS: positiveInt,
    LOGIN_RATE_LIMIT_MAX_ATTEMPTS: positiveInt,
    LOGIN_RATE_LIMIT_WINDOW: duration,
    IDEMPOTENCY_TTL: duration,

    REDIS_HOST: requiredString,
    REDIS_PORT: port,
    // Must be present; may be empty for a local Redis without auth.
    REDIS_PASSWORD: z.string(),

    MAILJET_API_KEY: requiredString,
    MAILJET_SECRET_KEY: requiredString,
    MAILJET_FROM_EMAIL: z.email(),
    MAILJET_FROM_NAME: requiredString,

    LOG_LEVEL: z.enum(LOG_LEVELS),
});

function loadEnv() {
    const result = schema.safeParse(process.env);
    if (!result.success) {
        const problems = result.error.issues
            .map((issue) => `  - ${issue.path.join('.')}: ${issue.message}`)
            .join('\n');
        // The logger depends on this config, so startup failures are written to stderr directly.
        process.stderr.write(`Invalid environment configuration. Refusing to start.\n${problems}\n`);
        process.exit(1);
    }
    return result.data;
}

const parsed = loadEnv();

export const env = {
    nodeEnv: parsed.NODE_ENV,
    isProduction: parsed.NODE_ENV === 'production',
    port: parsed.PORT,
    http: {
        corsOrigins: parsed.CORS_ORIGINS.split(',').map((origin) => origin.trim()),
        jsonBodyLimit: parsed.JSON_BODY_LIMIT,
        trustProxyHops: parsed.TRUST_PROXY_HOPS,
    },
    db: {
        host: parsed.DB_HOST,
        port: parsed.DB_PORT,
        username: parsed.DB_USERNAME,
        password: parsed.DB_PASSWORD,
        name: parsed.DB_NAME,
        poolMax: parsed.DB_POOL_MAX,
        migrationDirectory: path.resolve(__dirname, '../../../', parsed.DB_MIGRATION_DIRECTORY),
        migrationExtension: parsed.DB_MIGRATION_EXTENSION,
    },
    auth: {
        accessSecret: parsed.ACCESS_SECRET,
        accessTtlSeconds: durationToSeconds(parsed.ACCESS_EXPIRES_IN),
        accessTtlMs: durationToMs(parsed.ACCESS_EXPIRES_IN),
        refreshTtlMs: durationToMs(parsed.REFRESH_EXPIRES_IN),
        refreshAbsoluteTtlMs: durationToMs(parsed.REFRESH_ABSOLUTE_TTL),
        refreshReuseGraceMs: durationToMs(parsed.REFRESH_REUSE_GRACE),
        bcryptSaltRounds: parsed.BCRYPT_SALT_ROUNDS,
        passwordResetOtpTtlMs: durationToMs(parsed.PASSWORD_RESET_OTP_TTL),
        emailVerificationOtpTtlMs: durationToMs(parsed.EMAIL_VERIFICATION_OTP_TTL),
        otpMaxAttempts: parsed.OTP_MAX_ATTEMPTS,
        loginRateLimit: {
            maxAttempts: parsed.LOGIN_RATE_LIMIT_MAX_ATTEMPTS,
            windowSeconds: durationToSeconds(parsed.LOGIN_RATE_LIMIT_WINDOW),
        },
    },
    idempotency: {
        ttlSeconds: durationToSeconds(parsed.IDEMPOTENCY_TTL),
    },
    redis: {
        host: parsed.REDIS_HOST,
        port: parsed.REDIS_PORT,
        password: parsed.REDIS_PASSWORD,
    },
    mailjet: {
        apiKey: parsed.MAILJET_API_KEY,
        secretKey: parsed.MAILJET_SECRET_KEY,
        fromEmail: parsed.MAILJET_FROM_EMAIL,
        fromName: parsed.MAILJET_FROM_NAME,
    },
    logLevel: parsed.LOG_LEVEL,
} as const;
