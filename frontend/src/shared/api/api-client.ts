import { API_PREFIX } from "./env";
import { ApiError, type ApiErrorCode } from "@/shared/types/api-error";

type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

export interface ApiRequestOptions {
  method?: HttpMethod;
  body?: unknown;
  /** Sent as the Idempotency-Key header for writes that must not be repeated. */
  idempotencyKey?: string;
  signal?: AbortSignal;
}

const AUTH_PATH_PREFIX = "/auth/";
const REFRESH_PATH = "/auth/refresh";
const HTTP_NO_CONTENT = 204;
const HTTP_UNAUTHORIZED = 401;
const HEADER_IDEMPOTENCY_KEY = "Idempotency-Key";
const HEADER_CORRELATION_ID = "X-Correlation-Id";
const HEADER_RETRY_AFTER = "Retry-After";
const JSON_CONTENT_TYPE = "application/json";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function parseRetryAfter(value: string | null): number | undefined {
  if (!value) return undefined;
  const seconds = Number(value);
  return Number.isFinite(seconds) && seconds >= 0 ? seconds : undefined;
}

/** One refresh shared by all requests that hit 401 at the same time (avoids racing rotations). */
let refreshInFlight: Promise<boolean> | null = null;

function refreshSession(): Promise<boolean> {
  refreshInFlight ??= fetch(`${API_PREFIX}${REFRESH_PATH}`, { method: "POST", credentials: "include" })
    .then((response) => response.ok)
    .catch(() => false)
    .finally(() => {
      refreshInFlight = null;
    });
  return refreshInFlight;
}

async function send(path: string, options: ApiRequestOptions): Promise<Response> {
  const headers: Record<string, string> = { Accept: JSON_CONTENT_TYPE };
  if (options.body !== undefined) headers["Content-Type"] = JSON_CONTENT_TYPE;
  if (options.idempotencyKey) headers[HEADER_IDEMPOTENCY_KEY] = options.idempotencyKey;

  try {
    return await fetch(`${API_PREFIX}${path}`, {
      method: options.method ?? "GET",
      headers,
      body: options.body === undefined ? undefined : JSON.stringify(options.body),
      credentials: "include",
      signal: options.signal,
    });
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") throw error;
    throw new ApiError(0, "NETWORK_ERROR", "Network request failed");
  }
}

async function parse<T>(response: Response): Promise<T> {
  if (response.status === HTTP_NO_CONTENT) return undefined as T;

  let payload: unknown;
  try {
    payload = await response.json();
  } catch {
    payload = undefined;
  }

  if (response.ok && isRecord(payload) && payload.success === true) {
    return payload.data as T;
  }

  const error = isRecord(payload) && isRecord(payload.error) ? payload.error : undefined;
  const code = (typeof error?.code === "string" ? error.code : "UNKNOWN_ERROR") as ApiErrorCode;
  const message = typeof error?.message === "string" ? error.message : response.statusText;
  const correlationId =
    (typeof error?.correlationId === "string" ? error.correlationId : undefined) ??
    response.headers.get(HEADER_CORRELATION_ID) ??
    undefined;

  throw new ApiError(response.status, code, message, {
    details: error?.details,
    correlationId,
    retryAfterSeconds: parseRetryAfter(response.headers.get(HEADER_RETRY_AFTER)),
  });
}

/**
 * Calls the DAFA API (same origin, httpOnly cookies) and returns `data` from the success envelope.
 * Throws ApiError on failure. A 401 on a non-auth endpoint triggers one shared refresh and one retry.
 */
export async function apiRequest<T>(path: string, options: ApiRequestOptions = {}): Promise<T> {
  let response = await send(path, options);

  const mayRefresh = response.status === HTTP_UNAUTHORIZED && !path.startsWith(AUTH_PATH_PREFIX);
  if (mayRefresh && (await refreshSession())) {
    response = await send(path, options);
  }

  return parse<T>(response);
}

/** A fresh key per user action; reuse the same key when retrying that action. */
export function createIdempotencyKey(): string {
  return crypto.randomUUID();
}
