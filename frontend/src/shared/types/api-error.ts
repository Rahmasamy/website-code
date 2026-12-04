/** Error codes returned by the backend in `error.code` (docs-hub/architecture/api-design.md), plus client-side codes. */
export type ApiErrorCode =
  | "VALIDATION_FAILED"
  | "MALFORMED_REQUEST"
  | "PAYLOAD_TOO_LARGE"
  | "NOT_FOUND"
  | "ROUTE_NOT_FOUND"
  | "CONFLICT"
  | "NOT_AUTHENTICATED"
  | "FORBIDDEN"
  | "RATE_LIMITED"
  | "IDEMPOTENCY_KEY_REQUIRED"
  | "IDEMPOTENCY_IN_PROGRESS"
  | "SERVICE_UNAVAILABLE"
  | "INTERNAL_ERROR"
  | "INVALID_CREDENTIALS"
  | "INVALID_OTP"
  | "OTP_LOCKED"
  | "EMAIL_NOT_VERIFIED"
  | "USER_ALREADY_EXISTS"
  | "USER_NOT_FOUND"
  | "ADDRESS_NOT_FOUND"
  // client-side
  | "NETWORK_ERROR"
  | "UNKNOWN_ERROR";

/** One entry of `error.details` for VALIDATION_FAILED responses. */
export interface FieldError {
  field: string;
  messages: string[];
}

interface ApiErrorOptions {
  details?: unknown;
  correlationId?: string;
  retryAfterSeconds?: number;
}

/** Normalized failure of any API call. Branch on `code`, never on `message`. */
export class ApiError extends Error {
  readonly status: number;
  readonly code: ApiErrorCode;
  readonly details?: unknown;
  readonly correlationId?: string;
  readonly retryAfterSeconds?: number;

  constructor(status: number, code: ApiErrorCode, message: string, options: ApiErrorOptions = {}) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
    this.details = options.details;
    this.correlationId = options.correlationId;
    this.retryAfterSeconds = options.retryAfterSeconds;
  }
}

export function isApiError(error: unknown): error is ApiError {
  return error instanceof ApiError;
}

export function isFieldErrorList(value: unknown): value is FieldError[] {
  return (
    Array.isArray(value) &&
    value.every(
      (item) =>
        typeof item === "object" &&
        item !== null &&
        typeof (item as FieldError).field === "string" &&
        Array.isArray((item as FieldError).messages),
    )
  );
}
