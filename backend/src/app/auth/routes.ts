import {Request, Router} from "express";
import {TOKENS} from "../../lib/di/tokens";
import {container} from "../../lib/di/container";
import {env} from "../../lib/config/env";
import {authenticate} from "../../lib/auth/guard";
import {idempotency} from "../../lib/idempotency/idempotency";
import {rateLimit} from "../../lib/rate-limit/rateLimit";
import {AuthController} from "./controller/auth.controller";

export const authRouter = Router();

const authController = container.resolve<AuthController>(TOKENS.AuthController);

const UNKNOWN_CLIENT = "unknown";

export const AUTH_RATE_LIMITERS = {
    LOGIN: "login",
    REGISTER: "register",
    VERIFY_EMAIL: "verify-email",
    RESEND_VERIFICATION: "resend-verification",
    PASSWORD_RESET: "password-reset",
} as const;

function clientAndEmailKey(req: Request): string {
    const email = typeof req.body?.email === "string" ? req.body.email.toLowerCase() : "";
    return `${req.ip ?? UNKNOWN_CLIENT}:${email}`;
}

/** Brute-force and abuse protection: per client IP + email, limits from config. */
function limiter(name: string) {
    return rateLimit({
        name,
        maxAttempts: env.auth.loginRateLimit.maxAttempts,
        windowSeconds: env.auth.loginRateLimit.windowSeconds,
        keyFn: clientAndEmailKey,
    });
}

const passwordResetLimiter = limiter(AUTH_RATE_LIMITERS.PASSWORD_RESET);

// Duplicate registrations are rejected by the unique email/phone constraints (409).
authRouter.post('/register', limiter(AUTH_RATE_LIMITERS.REGISTER), authController.register);
authRouter.post('/verify-email', limiter(AUTH_RATE_LIMITERS.VERIFY_EMAIL), authController.verifyEmail);
authRouter.post('/resend-verification', limiter(AUTH_RATE_LIMITERS.RESEND_VERIFICATION), idempotency({strict: true}), authController.resendVerification);
authRouter.post('/login', limiter(AUTH_RATE_LIMITERS.LOGIN), authController.login);
authRouter.post('/forget-password', passwordResetLimiter, idempotency({strict: true}), authController.forgetPassword);
authRouter.post('/reset-password', passwordResetLimiter, authController.resetPassword);
authRouter.post('/refresh', authController.refresh);
authRouter.post('/logout', authController.logout);
authRouter.post('/logout-all', authenticate, authController.logoutAll);
