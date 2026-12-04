import {RedisCacheProvider} from "../../pkg/cache/redis";
import {env} from "../config/env";
import {logger} from "../logger/logger";

const REDIS_MAX_RETRIES_PER_REQUEST = 3;

export const cacheProvider = new RedisCacheProvider({
    host: env.redis.host,
    port: env.redis.port,
    password: env.redis.password || undefined,
    maxRetriesPerRequest: REDIS_MAX_RETRIES_PER_REQUEST,
    onError: (error) => logger.error("Redis error", {error}),
});
