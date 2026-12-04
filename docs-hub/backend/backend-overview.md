---
title: Backend overview
owner: DAFA Engineering
status: draft
last_verified: 2026-12-04
tags: [backend, overview]
related: [existing-folder-structure.md, ../architecture/system-design.md, ../architecture/module-boundaries.md, ../architecture/api-design.md, ../quality/backend-quality-gates.md, ../frontend/frontend-overview.md]
---

# Backend overview

Mirror of [frontend-overview.md](../frontend/frontend-overview.md). Instructions for agents: [`backend/CLAUDE.md`](../../backend/CLAUDE.md).

## Stack

| Concern | Choice (verified in `backend/package.json`) |
|---|---|
| Runtime / language | Node.js 26, TypeScript 5.9 (CommonJS output, strict) |
| HTTP | Express 5, helmet, cors, cookie-parser |
| Data | PostgreSQL via Knex 3 + `pg`; raw-SQL migrations |
| DI | tsyringe (`lib/di/container.ts`, `lib/di/tokens.ts`) |
| Validation | class-validator DTOs; Zod for environment config |
| Cache / limits / idempotency | Redis via ioredis |
| Email | Mailjet |
| Tests | Jest + ts-jest (unit), Supertest (integration) |
| Package manager | npm |

## Architecture

One deployable modular monolith ([ADR-0001](../adr/0001-modular-monolith.md)). Built modules: `auth`, `user`, `customer-address`, `health`. Planned modules and ownership: [module-boundaries.md](../architecture/module-boundaries.md). Target platform and capacity: [system-design.md](../architecture/system-design.md). API contract: [api-design.md](../architecture/api-design.md).

Request lifecycle: correlation ID → request logger → helmet → CORS → JSON body (size limit) → cookies → `/api` routers (guards, rate limits, idempotency → controller → service → repository) → not-found → error handler.

## Workflow (backend track)

`/backend-system-design` → `/develop-backend` → `/write-backend-tests` → `/manual-backend-qa` → `/review-backend` → `/update-backend-docs`, with agents `flow-backend-architect`, `flow-backend-developer`, `flow-backend-test-author`, `flow-backend-qa`, `flow-backend-code-reviewer`, `flow-backend-docs-updater`, `flow-commerce-reviewer`.

## Quality

Gates: [backend-quality-gates.md](../quality/backend-quality-gates.md). Tests: [backend-testing-strategy.md](../quality/backend-testing-strategy.md). Setup: [backend-quickstart.md](../operations/backend-quickstart.md).
