export const HTTP_HEADERS = {
    CORRELATION_ID: "X-Correlation-Id",
    IDEMPOTENCY_KEY: "Idempotency-Key",
    IDEMPOTENT_REPLAY: "Idempotent-Replayed",
    RETRY_AFTER: "Retry-After",
    CACHE_STATUS: "X-Cache",
} as const;
