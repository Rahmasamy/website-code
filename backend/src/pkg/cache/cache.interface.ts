export interface ICacheProvider {
    get(key: string): Promise<string | null>;
    set(key: string, value: string, ttlSeconds?: number): Promise<void>;
    /** Sets the key only if it does not exist. Returns true when the key was set. */
    setIfAbsent(key: string, value: string, ttlSeconds: number): Promise<boolean>;
    /** Atomically increments a counter; the TTL is applied when the counter is created. Returns the new value. */
    increment(key: string, ttlSeconds: number): Promise<number>;
    /** Remaining time to live in seconds, or a negative value if the key has no TTL or does not exist. */
    ttl(key: string): Promise<number>;
    del(key: string): Promise<void>;
    ping(): Promise<void>;
    close(): Promise<void>;
}
