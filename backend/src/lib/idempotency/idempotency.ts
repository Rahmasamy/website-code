import {Request, Response, NextFunction} from "express";
import {ICacheProvider} from "../../pkg/cache/cache.interface";
import {toSeconds} from "../../pkg/utils/time";
import {env} from "../config/env";
import {container} from "../di/container";
import {TOKENS} from "../di/tokens";
import {AppError} from "../error/AppError";
import {ErrorCode} from "../error/error-codes";
import {HTTP_HEADERS} from "../http/headers";
import {HttpStatus, isSuccessStatus} from "../http/status";
import {logger} from "../logger/logger";

const IDEMPOTENT_METHODS = new Set(["POST", "PATCH", "PUT"]);
const IN_PROGRESS_MARKER = "__in_progress__";
const IN_PROGRESS_TTL_SECONDS = toSeconds(1, 'm');
const MAX_KEY_LENGTH = 255;

interface IdempotencyOptions {
    /** Reject requests without an Idempotency-Key header and fail closed when the store is unavailable. */
    strict?: boolean;
}

interface StoredResponse {
    statusCode: number;
    body: unknown;
}

/**
 * Repeating an identical write with the same Idempotency-Key replays the first successful response
 * instead of repeating its effects. Concurrent duplicates are rejected while the first is in flight.
 * Failed responses are not stored, so the client can retry with the same key.
 */
export function idempotency(options: IdempotencyOptions = {}) {
    const {strict = false} = options;

    return async (req: Request, res: Response, next: NextFunction) => {
        if (!IDEMPOTENT_METHODS.has(req.method)) {
            return next();
        }

        const idempotencyKey = req.get(HTTP_HEADERS.IDEMPOTENCY_KEY);
        if (!idempotencyKey || idempotencyKey.length > MAX_KEY_LENGTH) {
            if (strict) {
                return next(new AppError(
                    `A valid ${HTTP_HEADERS.IDEMPOTENCY_KEY} header is required`,
                    HttpStatus.BAD_REQUEST,
                    ErrorCode.IDEMPOTENCY_KEY_REQUIRED,
                ));
            }
            return next();
        }

        const scope = req.user?.userId ?? "anonymous";
        const key = `idempotency:${scope}:${req.method}:${req.originalUrl}:${idempotencyKey}`;
        let cacheProvider: ICacheProvider;

        try {
            cacheProvider = container.resolve<ICacheProvider>(TOKENS.CacheProvider);
            const acquired = await cacheProvider.setIfAbsent(key, IN_PROGRESS_MARKER, IN_PROGRESS_TTL_SECONDS);
            if (!acquired) {
                const stored = await cacheProvider.get(key);
                if (!stored || stored === IN_PROGRESS_MARKER) {
                    return next(new AppError(
                        "A request with this idempotency key is already being processed",
                        HttpStatus.CONFLICT,
                        ErrorCode.IDEMPOTENCY_IN_PROGRESS,
                    ));
                }
                const replay = JSON.parse(stored) as StoredResponse;
                res.setHeader(HTTP_HEADERS.IDEMPOTENT_REPLAY, "true");
                return res.status(replay.statusCode).json(replay.body);
            }
        } catch (error) {
            logger.error("Idempotency store unavailable", {error});
            if (strict) {
                return next(new AppError(
                    "Idempotency service unavailable",
                    HttpStatus.SERVICE_UNAVAILABLE,
                    ErrorCode.SERVICE_UNAVAILABLE,
                ));
            }
            return next();
        }

        const originalJson = res.json.bind(res);
        res.json = ((body: unknown) => {
            const write = isSuccessStatus(res.statusCode)
                ? cacheProvider.set(key, JSON.stringify({statusCode: res.statusCode, body} satisfies StoredResponse), env.idempotency.ttlSeconds)
                : cacheProvider.del(key);
            write.catch((error) => logger.error("Failed to persist idempotency result", {error}));
            return originalJson(body);
        }) as Response["json"];

        next();
    };
}
