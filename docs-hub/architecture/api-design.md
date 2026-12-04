---
title: API design
owner: DAFA Engineering
status: draft
last_verified: 2026-12-03
tags: [architecture, api]
related: [module-boundaries.md, data-model.md, system-overview.md]
---

# API design

REST + JSON under `/api`, served by `backend/`. This document describes the implemented contract; the code in `backend/src` is the source of truth. No OpenAPI file exists yet (decision pending); do not create one that drifts from the code.

## Endpoints (implemented)

| Method | Path | Auth | Notes |
|---|---|---|---|
| GET | `/api/health` | public | 200 `{status:"ok", dependencies:{database, redis}}` or 503 `degraded` |
| POST | `/api/auth/register` | public, rate-limited | Creates an **unverified customer** and emails a 6-digit code; **no cookies**; 201 `{user, verificationRequired: true}`; 409 `USER_ALREADY_EXISTS` |
| POST | `/api/auth/verify-email` | public, rate-limited | `{email, otp}`; verifies the email and starts a session (sets cookies); 200 `{user}`; 401 `INVALID_OTP`; 403 `OTP_LOCKED` |
| POST | `/api/auth/resend-verification` | public, rate-limited, `Idempotency-Key` required | Always 200 (no enumeration) |
| POST | `/api/auth/login` | public, rate-limited | Sets cookies; 200 `{user}`; 401 `INVALID_CREDENTIALS` (constant-time for unknown emails); 403 `EMAIL_NOT_VERIFIED`; 429 `RATE_LIMITED` |
| POST | `/api/auth/forget-password` | public, rate-limited, `Idempotency-Key` required | Always 200 (does not reveal whether the email exists) |
| POST | `/api/auth/reset-password` | public, rate-limited | `{email, otp, newPassword}`; revokes all sessions; clears cookies; 401 `INVALID_OTP`; 403 `OTP_LOCKED` |
| POST | `/api/auth/refresh` | refresh cookie | Rotates the refresh token (reuse detection) and re-issues both cookies; 401 `NOT_AUTHENTICATED` clears cookies |
| POST | `/api/auth/logout` | refresh cookie (optional) | Revokes the current session; clears cookies; 204 (idempotent) |
| POST | `/api/auth/logout-all` | customer/admin | Revokes every session of the user; clears cookies; 204 |
| GET | `/api/user/me` | customer/admin | Own profile incl. `emailVerified` |
| PATCH | `/api/user/me` | customer/admin | `{name?, phone?}`; 409 if phone taken |
| GET | `/api/customer/addresses` | customer/admin | Own addresses, default first |
| POST | `/api/customer/addresses` | customer/admin, optional `Idempotency-Key` | 201 address |
| PATCH | `/api/customer/addresses/:addressId` | owner only | 404 if not owned |
| DELETE | `/api/customer/addresses/:addressId` | owner only | 204 |

Planned endpoints (URLs only) for every module are listed in [system-design.md, section 3](system-design.md#3-api-contracts-urls-only). Move an endpoint into the table above when it is implemented.

## Conventions

- **Paths**: plural nouns, kebab-case, nested only for ownership (`/customer/addresses`). Admin endpoints will use an `/admin/...` prefix inside the owning module's router.
- **Fields**: camelCase in JSON, snake_case in the database; repositories map between them.
- **Success envelope**: `{ "success": true, "data": …, "meta"?: {…} }`.
- **Error envelope**: `{ "success": false, "error": { "code": "ERROR_CODE", "message": "…", "details"?: […], "correlationId": "…" } }`. `code` values live in `backend/src/lib/error/error-codes.ts` and are stable for clients. 5xx responses never include internal messages or stacks.
- **Validation errors**: 400 `VALIDATION_FAILED` with `details: [{field, messages[]}]`. Unknown body properties are rejected.
- **Status codes**: from `HttpStatus`; 200 read/update, 201 create, 204 delete, 400 validation, 401 unauthenticated, 403 forbidden, 404 not found/not owned, 409 conflict, 413 body too large, 429 rate limited, 503 dependency down.
- **Never expose internal models**: services map entities to explicit response shapes (no password hashes, no internal columns).

## Authentication and authorization

- Cookies (httpOnly, `SameSite=Lax`, `secure` in production): `access_token` (JWT, 15 min, path `/`), `refresh_token` (opaque, rotating, 7 days sliding with a 30-day cap, path `/api/auth`), `session` (value `1`, UX hint for the frontend proxy, no authority). See ADR-0013. Tokens are never returned in bodies.
- The frontend must send requests with credentials (`credentials: "include"`); CORS allows only `CORS_ORIGINS`.
- `authenticate` validates the access cookie; `authorize(SystemRole.ADMIN)` restricts admin operations. Resource ownership is enforced in queries (`WHERE user_id = ?`).

## Pagination and filtering (for list endpoints)

Cursor pagination with a whitelisted filter syntax (`lib/http/pagination/`):

```
GET /api/products?limit=20&sortBy=createdAt&sortOrder=desc&cursor=2026-11-01T10:00:00.000Z
                 &createdAt[gte]=2025-01-01&price[lte]=200000&status=published
```

- Each endpoint declares `filterable` (API field → column + allowed operators: `eq gt gte lt lte in like`) and `sortable` fields. Anything else returns 400.
- `limit` defaults to 20, max 100. Responses: `meta: {nextCursor, hasMore, count}`.

## Idempotency

`Idempotency-Key` header on writes where duplicates are harmful (order placement, payments, password-reset emails). The first successful response is stored (default 24h, `IDEMPOTENCY_TTL`) and replayed with `Idempotent-Replayed: true`; a concurrent duplicate gets 409 `IDEMPOTENCY_IN_PROGRESS`; failed responses are not stored. Keys are scoped per user.

## Observability headers

`X-Correlation-Id` is accepted (if well-formed) and always returned; include it in bug reports. `Retry-After` accompanies 429.
