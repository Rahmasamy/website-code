---
name: frontend-api-contract-discipline
description: How the DAFA frontend consumes the backend API - contract sources, base URL, credentials and cookies, response envelope and error codes, loading/empty/error states, pagination/filters, idempotency and backend-authoritative pricing. Use when integrating or changing any API call in frontend/.
---

# Frontend API contract discipline

**Contract sources of truth:** `docs-hub/architecture/api-design.md` (implemented endpoints, envelope, error codes, auth) and `docs-hub/architecture/system-design.md` §3 (planned URLs). If an endpoint or field is not documented there, **do not invent it**: raise it for `/construct-spec` or `/backend-system-design`.

## Current state

No API integration exists. `src/shared/api/api-client.ts`, `src/shared/api/env.ts`, auth services/hooks/store and `src/shared/types/api-error.ts` are `export {}` placeholders; pages use mock data from `src/shared/lib/consts/boxesData.ts`. No fetch library is installed (TanStack Query is a pending decision).

## Rules when integrating

1. **One client**: implement calls through `src/shared/api/api-client.ts`; feature calls in `src/modules/<Feature>/services/`.
2. **Base URL** from a public env variable read in `src/shared/api/env.ts` (name decided in the integration spec, e.g. `NEXT_PUBLIC_API_BASE_URL`). Never secrets in `NEXT_PUBLIC_*`.
3. **Auth**: the backend sets httpOnly cookies (`access_token`, `refresh_token`); send requests with `credentials: "include"`; never read or store tokens in JS. On `401 NOT_AUTHENTICATED`, try `POST /api/auth/refresh` once, then treat as signed out.
4. **Envelope**: `{ success: true, data, meta? }` / `{ success: false, error: { code, message, details?, correlationId } }`. Normalize failures into one typed error; branch on `error.code`, never on message text.
5. **States**: distinguish loading, empty, validation error (`VALIDATION_FAILED` with `details[]` → field errors), unauthorized (401/403), not found, rate limited (`429` + `Retry-After`), server failure (5xx → friendly message + correlation ID for support). Never show stack traces or internal messages.
6. **Lists**: pass filters in the backend's whitelisted syntax (`?ageStage=newborn&price[lte]=500000&sortBy=createdAt&sortOrder=desc&cursor=…`); use `meta.nextCursor`/`hasMore`.
7. **Writes that must not duplicate** (orders, password reset) send an `Idempotency-Key` header (one per user action, reused on retry); disable the submit button while pending.
8. **Backend-authoritative**: display prices, totals, stock and permissions from the API (`/api/checkout/quote` for totals). Never compute a trusted total in the browser.
9. **Fetch where it belongs**: server-side for page content; client-side only for user-driven interactions. Avoid refetching the same data without a reason.
