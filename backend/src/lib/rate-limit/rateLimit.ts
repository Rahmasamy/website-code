import {Request, Response, NextFunction} from "express";
import {ICacheProvider} from "../../pkg/cache/cache.interface";
import {container} from "../di/container";
import {TOKENS} from "../di/tokens";
import {AppError} from "../error/AppError";
import {ErrorCode} from "../error/error-codes";
import {HTTP_HEADERS} from "../http/headers";
import {HttpStatus} from "../http/status";
import {logger} from "../logger/logger";

interface RateLimitOptions {
    /** Namespace for the counter, e.g. "login". */
    name: string;
    maxAttempts: number;
    windowSeconds: number;
    /** Builds the identity being limited. Defaults to the client IP. */
    keyFn?: (req: Request) => string;
}

const UNKNOWN_CLIENT = "unknown";

/**
 * Fixed-window rate limiter backed by the shared cache (Redis), so limits hold across restarts and instances.
 * Fails open (allows the request and logs an error) if the store is unavailable.
 */
export function rateLimit(options: RateLimitOptions) {
    const keyFn = options.keyFn ?? ((req: Request) => req.ip ?? UNKNOWN_CLIENT);

    return async (req: Request, res: Response, next: NextFunction) => {
        const key = `rate-limit:${options.name}:${keyFn(req)}`;
        try {
            const cacheProvider = container.resolve<ICacheProvider>(TOKENS.CacheProvider);
            const attempts = await cacheProvider.increment(key, options.windowSeconds);
            if (attempts > options.maxAttempts) {
                const retryAfter = await cacheProvider.ttl(key);
                res.setHeader(HTTP_HEADERS.RETRY_AFTER, String(Math.max(retryAfter, 0)));
                return next(new AppError(
                    "Too many attempts, please try again later",
                    HttpStatus.TOO_MANY_REQUESTS,
                    ErrorCode.RATE_LIMITED,
                ));
            }
        } catch (error) {
            logger.error("Rate limit store unavailable", {error, limiter: options.name});
        }
        next();
    };
}
