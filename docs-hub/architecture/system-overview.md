---
title: System overview
owner: DAFA Engineering
status: draft
last_verified: 2026-12-03
tags: [architecture]
related: [modular-monolith.md, module-boundaries.md, api-design.md, ../operations/backend-quickstart.md]
---

# System overview

```
 Browser (Arabic-first, mobile)          backend/ (one deployable)                 Data
┌──────────────────────────┐   HTTPS   ┌───────────────────────────────┐   SQL   ┌────────────┐
│ frontend/ Next.js 16     │──/api/*──▶│ Express 5 modular monolith    │────────▶│ PostgreSQL │
│ App Router, React 19     │ cookies   │ auth · user · customer-address │         └────────────┘
│ Tailwind 3 (RTL)         │◀──JSON────│ health · (planned modules)     │──────┐  ┌────────────┐
└──────────────────────────┘           └───────────────────────────────┘      └─▶│ Redis      │
                                              │ transactional email              │ rate limit,│
                                              ▼                                  │ idempotency│
                                         Mailjet API                             └────────────┘
```

## Applications

| | Frontend (`frontend/`) | Backend (`backend/`) |
|---|---|---|
| Language | TypeScript 7 | TypeScript 5.9 (CommonJS output) |
| Framework | Next.js 16 App Router, React 19 | Express 5 |
| Styling / data | Tailwind CSS 3, shadcn-style primitives | Knex 3 + `pg`, tsyringe DI, class-validator, Zod (env) |
| Package manager | npm | npm |
| Tests | none yet | Jest (unit), Jest + Supertest (integration) |
| State today | Static UI with mock data; 31 placeholder files; no API calls yet | Auth, user profile, customer addresses, health |

## Runtime dependencies

- **PostgreSQL**: the single primary database. Separate databases for development and tests.
- **Redis**: login/password-reset rate limits, idempotency keys, optional response cache. Not a source of truth.
- **Mailjet**: transactional email (password reset OTP).
- **Object storage + CDN** for media (decided, not wired yet; [ADR-0007](../adr/0007-hosting-and-media-storage.md)).

## Request lifecycle (backend)

`correlationId` (reuse or create `X-Correlation-Id`, open request context) → `requestLogger` → `helmet` → `cors` (allow-list, credentials) → `express.json` (size limit) → `cookieParser` → `/api` routes (module router → optional `authenticate`/`authorize`, `rateLimit`, `idempotency` → controller → service → repository) → `notFoundHandler` → `errorHandler` (logs once, returns the error envelope).

## Deployment

Decided target ([ADR-0007](../adr/0007-hosting-and-media-storage.md)): one VPS running Docker Compose (nginx, frontend, backend, PostgreSQL, Redis) behind Cloudflare, media in S3-compatible object storage, nightly backups. **Built for the backend (2026-12-04, ADR-0014):** root compose stack with dev and prod overlays, backend Dockerfile, nginx with Cloudflare origin TLS, nightly backups ([deployment-and-environments.md](../operations/deployment-and-environments.md)); frontend container and CI/CD are pending. Local setup also works without Docker per [backend-quickstart.md](../operations/backend-quickstart.md). Full target architecture and DevOps plan: [system-design.md](system-design.md).