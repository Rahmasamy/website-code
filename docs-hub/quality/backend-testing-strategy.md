---
title: Backend testing strategy
owner: DAFA Engineering
status: draft
last_verified: 2026-12-03
tags: [quality, testing]
related: [../operations/backend-quickstart.md, ../architecture/api-design.md]
---

# Backend testing strategy

## Backend (`backend/`)

| Level | Tool | Location | Command | Needs |
|---|---|---|---|---|
| Unit | Jest + ts-jest | `src/test/unit/*.test.ts` | `npm test` | nothing external (loads `.env.test`) |
| Integration (HTTP + DB) | Jest + Supertest | `src/test/integration/**/*.integration.ts` | `npm run test:integration` | PostgreSQL test DB from `.env.test`, Redis |
| Typecheck | tsc | src + tests | `npm run typecheck` | — |

- Integration tests run serially (`maxWorkers: 1`). `globalSetup` runs migrations on the test DB; each test truncates all tables with `truncateAll()` (`src/test/helpers/util.ts`). **Never point `.env.test` at a database with real data.**
- External providers are mocked at the module boundary (e.g. `jest.mock("…/lib/email/init")`).
- Current coverage: auth (register, login, rate limiting, password reset, idempotency), health; unit tests for auth utils, time utils and the list-query parser.

### What every backend change must test

1. **Business rules and invariants** from the spec (one test per rule; name the rule in the test).
2. **Authorization**: unauthenticated (401), wrong role (403), another customer's resource (404).
3. **Validation**: rejected unknown fields, limits, malformed input.
4. **Error paths**: conflicts (409), not found, dependency failures where relevant.
5. **Data integrity** for commerce: concurrent stock reservation cannot oversell; order snapshots do not change after catalog edits; totals are computed server-side; idempotent replays do not duplicate effects.

Unit-test pure logic (pricing, composition rules, parsers). Integration-test anything that touches SQL, transactions or HTTP contracts.

## Rules

- Tests use invented data only (`example.test` emails, `010…` dummy phones). No real customer data in fixtures or seeds.
- A check is reported as passed only if it was actually run in this session; report failures with their output.
- Agents: `flow-backend-test-author` writes tests from acceptance criteria; `flow-backend-qa` runs the checks. Frontend testing: [frontend-testing-strategy.md](frontend-testing-strategy.md).
