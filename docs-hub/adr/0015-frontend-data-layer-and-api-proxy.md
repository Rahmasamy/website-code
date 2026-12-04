---
title: "ADR-0015: Frontend data layer (TanStack Query) and same-origin /api"
owner: DAFA Frontend
status: approved
last_verified: 2026-12-04
tags: [adr, frontend, api, data]
related: [../frontend/data-fetching-and-api-integration.md, ../specs/authentication.md, 0013-rotating-refresh-tokens.md, 0014-container-setup.md]
---

# ADR-0015: Frontend data layer (TanStack Query) and same-origin /api

- **Status:** Accepted (2026-12-04) · decides the data-fetching part of D23
- **Deciders:** Project owner

## Context

The frontend had no API integration; its scaffolding already reserved `src/shared/lib/react-query/query-client.ts`, `src/providers/query-provider.tsx`, `src/shared/api/api-client.ts` and feature `services/` + `hooks/` folders. Auth uses httpOnly cookies set by the backend (ADR-0013), and production serves the storefront and `/api` from one domain through nginx (ADR-0014).

## Decision

1. **TanStack Query** (`@tanstack/react-query`) is the frontend data layer. Layering per feature module: `services/` (plain typed functions calling the API client) → `hooks/` (`useQuery` / `useMutation`) → `components/` → `src/app` pages. Server state (e.g. the signed-in user from `GET /api/user/me`) lives in the query cache; no separate global store for it.
2. **One API client** (`src/shared/api/api-client.ts`) using `fetch` with `credentials: "include"`, the backend envelope, a typed `ApiError` (by `error.code`), and a single shared in-flight `POST /api/auth/refresh` with one retry when a non-auth request returns 401.
3. **Same-origin `/api`**: the browser always calls relative `/api/...`. In development `next.config.ts` rewrites `/api/:path*` to the backend URL from the server-only `BACKEND_URL` variable; in production nginx routes `/api` to the backend. No CORS dependence, cookies behave identically in dev and prod.
4. Form and validation libraries remain undecided (rest of D23); forms keep the existing controlled-input pattern.

## Consequences

- One runtime dependency added; future features (catalog, cart, orders) reuse the same client, error type and query client.
- `BACKEND_URL` is required for `next dev`/`next build` (documented in `frontend/.env.example`).
- Client components that use hooks need the `QueryProvider` (wired in `src/app/layout.tsx`).
