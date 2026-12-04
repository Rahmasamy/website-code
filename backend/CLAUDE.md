# Backend Track: Project Instructions

Read the shared [`../CLAUDE.md`](../CLAUDE.md) first (brand, product safety, approval gates). This file holds the backend track rules. It mirrors [`../frontend/CLAUDE.md`](../frontend/CLAUDE.md) section by section.

## 1. Stack

Express 5 + TypeScript 5.9 (CommonJS output, strict) modular monolith. Knex 3 + PostgreSQL (`pg`), Redis (`ioredis`), tsyringe DI, `class-validator` DTOs, Zod for environment config, Mailjet email, Jest + Supertest tests, npm. Overview: [`docs-hub/backend/backend-overview.md`](../docs-hub/backend/backend-overview.md).

The skills in `.claude/skills/` (`nodejs-best-practices`, `nodejs-backend-patterns`) are general guidance only; where their examples conflict with this file (`SELECT *`, env fallbacks, `console.log`, hardcoded bcrypt rounds or token lifetimes), this file wins.

## 2. Commands (run in `backend/`)

| Purpose | Command |
|---|---|
| Dev server (watch) | `npm run dev` |
| Typecheck (src + tests) | `npm run typecheck` |
| Unit tests (no DB) | `npm test` |
| Integration tests (test DB from `.env.test` + Redis) | `npm run test:integration` |
| Build to `dist/` | `npm run build` |
| Migrations | `npm run migrate:latest`, `npm run migrate:rollback`, `npm run migrate:make -- <name>` |
| Seed first admin | `SEED_ADMIN_EMAIL=… SEED_ADMIN_PHONE=… SEED_ADMIN_NAME=… SEED_ADMIN_PASSWORD=… npm run seed:run` |
| Reset dev DB schema (destructive, ask first) | `npm run db:reset` |
| Docker dev stack (Postgres 17, Redis 7, backend with hot reload) | `docker compose -f docker-compose.yml -f docker-compose.dev.yml up --watch` (from the repository root; see `docs-hub/operations/deployment-and-environments.md`) |
| Docker infra only (backend on host) | `docker compose -f docker-compose.yml -f docker-compose.dev.yml up -d postgres redis` |
| Lint | `npm run lint`: **no ESLint config yet**, report as skipped |

## 3. Structure (preserve it)

```
src/
  server.ts, app.ts, routes.ts      # bootstrap, middleware order, route mounting under /api
  app/<module>/                     # auth, user, customer-address, health
    routes.ts  controller/  service/  repository/  dto/  entity/  templates/  errors.ts  enums.ts  constants.ts
  lib/                              # config, di, error, http, logger, auth guard, correlation, idempotency,
                                    # rate-limit, cache, knex, validation, utils
  pkg/                              # provider adapters behind interfaces: cache (Redis), email (Mailjet), utils (time)
  migrations/  seeds/  test/{unit,integration,helpers}
```

Singular folder names only; never re-create `controllers/`, `repo/`, `services/` or `common/`. Map: [`docs-hub/backend/existing-folder-structure.md`](../docs-hub/backend/existing-folder-structure.md).

**Every module has a module doc** in `docs-hub/backend/<module>/<module>.md` (template and index: [`docs-hub/backend/README.md`](../docs-hub/backend/README.md)). Create it when the module is approved and update it in the same change as the code.

## 4. Workflow (backend track)

`/backend-system-design` → `/develop-backend` → `/write-backend-tests` → `/manual-backend-qa` → `/review-backend` → `/update-backend-docs` (shared before: `/brainstorm`, `/construct-spec`; whole flow: `/develop-feature-e2e`).

Agents: `flow-backend-architect`, `flow-backend-developer`, `flow-backend-test-author`, `flow-backend-qa`, `flow-backend-code-reviewer`, `flow-backend-docs-updater`, `flow-commerce-reviewer`. Skills: `modular-monolith-boundaries`, `write-migration`, `backend-api-contract-discipline`, `backend-security-and-authorization`, `backend-testing-strategy`, `inventory-consistency`, `pricing-and-money`, `order-lifecycle`, `gift-box-composition`, `product-catalog-management`.

## 5. Configuration and security

- **All environment variables are required**, validated in `src/lib/config/env.ts`; no fallback defaults; the app exits with a clear message if one is missing. Never read `process.env` elsewhere (seeds excepted). Add new variables to `.env.example`.
- **No hardcoded security settings**: bcrypt rounds, token/OTP lifetimes, rate-limit windows and idempotency TTL come from config.
- **Rate limiting** with `lib/rate-limit/rateLimit.ts` (Redis, per IP + email) on login, password reset and every abuse-prone endpoint.
- **Auth**: JWTs only in httpOnly cookies (`lib/utils/cookie.ts`), never in bodies. `authenticate` on protected routes, `authorize(SystemRole.ADMIN)` for admin. Roles: `customer`, `admin`; registration always creates a customer.
- **Logs** via `lib/logger/logger.ts` (JSON lines, ISO UTC timestamp, level, correlation ID, redaction). No `console.log`, no emojis, never request bodies, passwords, tokens, OTPs or addresses.

## 6. Code conventions

- **Layering**: route → controller → service → repository → database. Controllers: `validateBody`, call the service, `sendSuccess`. Services: rules and transactions. Only repositories touch Knex.
- **Classes + DI**: `@injectable()` controllers, services, repositories registered in `lib/di/container.ts` with symbols in `lib/di/tokens.ts`; DB injected with `TOKENS.Db`.
- **Module boundaries**: use another module only through its service (e.g. auth calls `UserService`, never `UserRepository` or `users`).
- **No magic strings or numbers**: `constants.ts`, `enums.ts`, `lib/error/error-codes.ts`, `lib/http/headers.ts`. HTTP status codes from `lib/http/status.ts` (`HttpStatus`).
- **Errors**: throw new `AppError` subclass instances with an `ErrorCode` at the failure site.
- **Time** via `pkg/utils/time.ts`; slug generation, when needed, in a string utility in `pkg/utils/`.
- **Responses** via `lib/http/response.ts`; map entities to explicit response shapes.

## 7. Data and API

- Migrations are **raw SQL** (`knex.raw`); never edit a migration that ran in a shared environment. **No column defaults.** Names `idx_/fk_/uq_/chk_<table>_<column>`. `VARCHAR(n)` with limits mirrored in constants and DTOs, `TIMESTAMPTZ`, `BIGSERIAL`/`BIGINT`, money `BIGINT` minor units. Index queried columns. Skill `write-migration`.
- Never `SELECT *`/`RETURNING *`; avoid N+1; `SELECT EXISTS` for existence; uniqueness via constraint + 409.
- Lists: `lib/http/pagination/parse-query.ts` whitelist (`?limit=20&cursor=…&sortBy=createdAt&sortOrder=desc&price[lte]=20`).
- `idempotency()` on writes whose duplicates are harmful; atomic multi-step writes in `db.transaction(...)`.
- Contract: [`docs-hub/architecture/api-design.md`](../docs-hub/architecture/api-design.md); keep it updated with every endpoint change (the frontend track consumes it).
- Pending: `customers` profile table (D12), see [`docs-hub/architecture/data-model.md`](../docs-hub/architecture/data-model.md).

## 8. Testing

Unit tests in `src/test/unit/*.test.ts` (no DB); integration tests in `src/test/integration/<area>/*.integration.ts` with Supertest, real test DB and Redis. Every business rule, authorization case (401/403/404-not-owned) and commerce invariant gets a test. Strategy: [`docs-hub/quality/backend-testing-strategy.md`](../docs-hub/quality/backend-testing-strategy.md).

## 9. Observability and health

Correlation ID per request (incoming `X-Correlation-Id` reused if well-formed) on every log line and in the response header; errors logged once in `lib/error/errorHandler.ts`; `GET /api/health` checks PostgreSQL and Redis (503 if either is down). Targets: [`docs-hub/architecture/nfrs.md`](../docs-hub/architecture/nfrs.md), [`slo-targets.md`](../docs-hub/architecture/slo-targets.md).

## 10. Definition of done (backend)

All gates in [`docs-hub/quality/backend-quality-gates.md`](../docs-hub/quality/backend-quality-gates.md): approved spec matched, boundaries respected, module doc in `docs-hub/backend/<module>/` current, `npm run typecheck`, `npm test`, `npm run test:integration` (when DB/HTTP changed) and `npm run build` actually run and passing, docs and `.env.example` updated, final report with real check results.
