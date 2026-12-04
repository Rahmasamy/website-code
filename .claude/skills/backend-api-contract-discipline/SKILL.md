---
name: backend-api-contract-discipline
description: DAFA backend API conventions - paths, response and error envelope, error codes, status codes, validation, pagination/filtering, idempotency and keeping frontend and docs in sync. Use when adding or changing any endpoint or when the frontend starts consuming one.
---

# API contract discipline (DAFA)

Reference: `docs-hub/architecture/api-design.md` (keep its endpoint table current).

## Checklist for every endpoint

1. **Path**: under `/api`, plural kebab-case nouns, owned by one module router; admin endpoints under `/admin/...` with `authenticate` + `authorize(SystemRole.ADMIN)`.
2. **Request**: a class-validator DTO with `@MaxLength` from module constants; `validateBody` rejects unknown fields. Route params parsed and validated (positive integer ids).
3. **Response**: `sendSuccess(res, data, HttpStatus.X)`; data is an explicit response shape built in the service (never an entity or DB row; no internal columns, cost prices or hashes).
4. **Errors**: throw a new subclass of `AppError` with an `ErrorCode` added to `lib/error/error-codes.ts`. Codes are stable; never rename one the frontend uses.
5. **Status codes**: `HttpStatus` constants only (201 create, 204 delete, 404 for resources the caller does not own).
6. **Lists**: `parseListQuery` with an explicit whitelist; cursor pagination; `meta: {nextCursor, hasMore, count}`; max 100 per page.
7. **Duplicates that matter**: `idempotency()` (strict for orders/payments).
8. **Abuse-prone**: `rateLimit({...})` with limits from config.
9. **Docs**: update the endpoint table and error codes in `api-design.md` in the same change.
10. **Frontend**: the consuming side follows the `frontend-api-contract-discipline` skill; announce contract changes in the spec so the frontend track can update its types.

Breaking changes (renamed fields, removed endpoints, changed semantics) need explicit approval and a migration path for the frontend. OpenAPI is not used yet; do not create a spec that drifts from the code.
