import {Request, Response, NextFunction} from "express";
import {ICacheProvider} from "../../pkg/cache/cache.interface";
import {toSeconds} from "../../pkg/utils/time";
import {container} from "../di/container";
import {TOKENS} from "../di/tokens";
import {HTTP_HEADERS} from "../http/headers";
import {HttpStatus, isSuccessStatus} from "../http/status";
import {logger} from "../logger/logger";

const DEFAULT_CACHE_TTL_SECONDS = toSeconds(1, 'h');
const CACHE_HIT = "HIT";
const CACHE_MISS = "MISS";

/** Response cache for public GET endpoints. Use `userScoped` for anything that depends on the caller. */
export function withCache(ttlSeconds = DEFAULT_CACHE_TTL_SECONDS, userScoped = false) {
    return async (req: Request, res: Response, next: NextFunction) => {
        try {
            const cacheProvider = container.resolve<ICacheProvider>(TOKENS.CacheProvider);
            const key = userScoped
                ? `cache:${req.method}:${req.originalUrl}:${req.user?.userId}`
                : `cache:${req.method}:${req.originalUrl}`;

            const cached = await cacheProvider.get(key);
            if (cached) {
                res.setHeader(HTTP_HEADERS.CACHE_STATUS, CACHE_HIT);
                return res.status(HttpStatus.OK).json(JSON.parse(cached));
            }

            const originalJson = res.json.bind(res);
            res.json = ((body: unknown) => {
                if (isSuccessStatus(res.statusCode)) {
                    cacheProvider.set(key, JSON.stringify(body), ttlSeconds)
                        .catch((error) => logger.warn("Failed to write response cache", {error, key}));
                }
                res.setHeader(HTTP_HEADERS.CACHE_STATUS, CACHE_MISS);
                return originalJson(body);
            }) as Response["json"];
            next();
        } catch (err) {
            next(err);
        }
    };
}
