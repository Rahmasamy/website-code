import Redis from "ioredis";
import type {ICacheProvider} from "./cache.interface";

export interface RedisConfig {
    host: string;
    port: number;
    password?: string;
    maxRetriesPerRequest: number;
    onError: (error: Error) => void;
}

const SET_IF_ABSENT_OK = "OK";

// Atomic INCR that sets the expiry only when the counter is created (works on all Redis versions).
const INCREMENT_WITH_TTL_SCRIPT = `
local count = redis.call('INCR', KEYS[1])
if count == 1 then
  redis.call('EXPIRE', KEYS[1], ARGV[1])
end
return count`;

export class RedisCacheProvider implements ICacheProvider {
    private readonly client: Redis;

    constructor(config: RedisConfig) {
        this.client = new Redis({
            host: config.host,
            port: config.port,
            password: config.password,
            lazyConnect: true,
            maxRetriesPerRequest: config.maxRetriesPerRequest,
        });
        this.client.on("error", config.onError);
        this.client.connect().catch(config.onError);
    }

    async get(key: string): Promise<string | null> {
        return this.client.get(key);
    }

    async set(key: string, value: string, ttlSeconds?: number): Promise<void> {
        if (ttlSeconds) {
            await this.client.set(key, value, "EX", ttlSeconds);
        } else {
            await this.client.set(key, value);
        }
    }

    async setIfAbsent(key: string, value: string, ttlSeconds: number): Promise<boolean> {
        const result = await this.client.set(key, value, "EX", ttlSeconds, "NX");
        return result === SET_IF_ABSENT_OK;
    }

    async increment(key: string, ttlSeconds: number): Promise<number> {
        const count = await this.client.eval(INCREMENT_WITH_TTL_SCRIPT, 1, key, ttlSeconds);
        return Number(count);
    }

    async ttl(key: string): Promise<number> {
        return this.client.ttl(key);
    }

    async del(key: string): Promise<void> {
        await this.client.del(key);
    }

    async ping(): Promise<void> {
        await this.client.ping();
    }

    async close(): Promise<void> {
        await this.client.quit();
    }
}
