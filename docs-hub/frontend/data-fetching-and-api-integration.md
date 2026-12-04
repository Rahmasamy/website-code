---
title: Data fetching and API integration
owner: DAFA Frontend
status: draft
last_verified: 2026-12-04
tags: [frontend, api, data]
related: [../architecture/api-design.md, ../architecture/system-design.md, state-and-forms.md, frontend-security.md, typescript-standards.md]
---

# Data fetching and API integration

Skill: `frontend-api-contract-discipline`.

## Current state

- **No integration.** Pages render mock data (`src/shared/lib/consts/boxesData.ts`). There is no `fetch` call, API client, environment variable or data library in the frontend.
- Placeholders waiting for implementation: `src/shared/api/api-client.ts`, `src/shared/api/env.ts`, `src/shared/types/api-error.ts`, `src/shared/lib/utils/Error/get-error-message.ts`, `src/shared/lib/react-query/query-client.ts`, `src/providers/query-provider.tsx`, `src/modules/auth/{config,hooks,services,store,types}/*`, `src/modules/User/{config,services,types}/*`.

## Contract (source of truth)

- Implemented backend endpoints and conventions: [api-design.md](../architecture/api-design.md) (auth, user profile, customer addresses, health).
- Planned URLs: [system-design.md §3](../architecture/system-design.md#3-api-contracts-urls-only). Bodies are defined per feature spec.
- No OpenAPI or generated types exist; do not create a contract that drifts from the backend.

## Conventions for integration

| Concern | Convention |
|---|---|
| Base URL | Public env variable read in `src/shared/api/env.ts` (name fixed in the integration spec); never secrets in `NEXT_PUBLIC_*` |
| Credentials | `credentials: "include"`; httpOnly `access_token`/`refresh_token` cookies set by the backend; refresh cookie path `/api/auth/refresh` |
| Envelope | `{ success: true, data, meta? }` / `{ success: false, error: { code, message, details?, correlationId } }` |
| Errors | Normalize to one typed error; branch on `error.code` (`VALIDATION_FAILED`, `NOT_AUTHENTICATED`, `FORBIDDEN`, `NOT_FOUND`, `RATE_LIMITED`, `IDEMPOTENCY_IN_PROGRESS`, …); show a friendly message and the correlation ID for 5xx |
| Auth expiry | On 401, call `POST /api/auth/refresh` once, retry once, else treat as signed out |
| Lists | Cursor pagination (`limit`, `cursor`, `sortBy`, `sortOrder`) and whitelisted filters (`price[gte]`, `price[lte]`, …); read `meta.nextCursor`, `meta.hasMore` |
| Idempotent writes | `Idempotency-Key` header per user action (orders, password reset) |
| Pricing | Display backend prices and `POST /api/checkout/quote` totals; never trust client-computed totals |
| Where to fetch | Server components for page content; client only for user-driven interactions |
| Caching | Public catalog: cached/revalidated; user data: never cached across users |
| Retries | Only idempotent GETs (and writes with an idempotency key) |
| Runtime validation | Narrow `unknown` responses at the client boundary; a schema library is a pending decision |
| Uploads | Admin-only, through backend endpoints (`/api/admin/products/:id/images`), validation authoritative on the backend |

## Pending decisions

Data-fetching library (TanStack Query placeholder exists) vs plain `fetch` with server components; runtime validation library; guest cart cookie handling details (ADR-0006) in the cart integration spec.
