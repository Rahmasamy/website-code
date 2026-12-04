---
title: "ADR-0010: Next.js rendering conventions"
owner: DAFA Frontend
status: approved
last_verified: 2026-12-04
tags: [adr, frontend, nextjs, rendering]
related: [../frontend/nextjs-routing-and-rendering.md, 0009-preserve-existing-frontend-structure.md]
---

# ADR-0010: Next.js rendering conventions

- **Status:** Accepted (2026-12-04)
- **Deciders:** Project owner

## Context

The frontend runs Next.js 16.4.6 with the App Router only. Pages are server files that render client page modules on mock data. Real data integration is coming, along with SEO and Core Web Vitals targets (NFR-PERF-01..03).

## Decision

1. **App Router only**; no Pages Router.
2. **Server Components by default.** `"use client"` only on components that need state, effects, event handlers or browser APIs, as small (leaf-level) as practical, with the reason stated in the change report.
3. **Pages stay thin**: a page composes a module component from `src/modules/<Feature>`; data loading for page content happens on the server.
4. **Public catalog pages** are static or revalidated on publish; **user-specific pages** (cart, checkout, profile, orders) are dynamic and never cached across users.
5. **Version-correct guidance**: agents read `frontend/node_modules/next/dist/docs/` for Next.js APIs (e.g. `params` is a Promise; `middleware.ts` is shown as "Proxy (Middleware)").
6. Metadata via `metadata`/`generateMetadata`; no unverified claims, fake ratings or prices in metadata or structured data.

## Consequences

- Existing whole-page client modules are tolerated for mock UI and split into server content + client leaves when their data integration is specified (not as a separate mass refactor).
- Build route tables are checked in reviews to catch accidental dynamic rendering.
