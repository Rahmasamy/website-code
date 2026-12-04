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
| POST | `/api/auth/register` | public | Creates a **customer**; sets cookies; 201 `{user}`; 409 `USER_ALREADY_EXISTS` |
| POST | `/api/auth/login` | public, rate-limited | Sets cookies; 200 `{user}`; 401 `INVALID_CREDENTIALS`; 429 `RATE_LIMITED` |
| POST | `/api/auth/forget-password` | public, rate-limited, `Idempotency-Key` required | Always 200 (does not reveal whether the email exists) |
| POST | `/api/auth/reset-password` | public, rate-limited | `{email, otp, newPassword}`; 401 `INVALID_OTP` |
| POST | `/api/auth/refresh` | refresh cookie | Re-issues the access cookie after re-reading the user |
| GET | `/api/user/me` | customer/admin | Own profile |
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

- Access and refresh JWTs are set as httpOnly, `SameSite=Lax` cookies (`secure` in production); the refresh cookie is scoped to `/api/auth/refresh`. Tokens are never returned in bodies.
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
