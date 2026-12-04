---
name: backend-testing-strategy
description: How DAFA backend tests are structured and what each backend change must cover - Jest unit tests, Supertest integration tests, test database rules and provider mocking. Use when writing or running backend tests or planning a backend test plan. Frontend testing is in frontend-testing-strategy.
---

# Backend testing strategy (DAFA)

Reference: `docs-hub/quality/backend-testing-strategy.md`.

## Backend layout and commands (`backend/`)

- Unit: `src/test/unit/<topic>.test.ts`, no DB/network; `npm test`. Config: `jest.config.js` (loads `.env.test` via `src/test/setup-test.env.ts`).
- Integration: `src/test/integration/<area>/<name>.integration.ts`; `npm run test:integration`. Config: `jest-integration.config.js` (`globalSetup` migrates the test DB; serial).
- Typecheck tests too: `npm run typecheck`.

## Integration test template

```ts
import request from "supertest";
import {createApp} from "../../../app";
import {db} from "../../../lib/knex/knex";
import {cacheProvider} from "../../../lib/cache/init";
import {HttpStatus} from "../../../lib/http/status";
import {ErrorCode} from "../../../lib/error/error-codes";
import {truncateAll} from "../../helpers/util";

jest.mock("../../../lib/email/init", () => ({emailProvider: {send: jest.fn()}}));

const app = createApp();
beforeEach(() => truncateAll());
afterAll(async () => { await db.destroy(); await cacheProvider.close(); });

it("returns 404 for another customer's address", async () => { /* arrange two users, act, assert */ });
```

## Coverage expected per change

Each spec rule → a test named after the rule; authorization (401/403/404-not-owned); validation (unknown field, limits); conflicts and not-found; commerce integrity (no oversell under concurrency, snapshot immutability, server-side totals, idempotent replay).

## Rules

- `.env.test` must point at a dedicated test database (tests truncate every table).
- Invented data only (`*.example.test`, `010…` phones).
- Assert with `HttpStatus` / `ErrorCode` constants and the envelope (`body.data`, `body.error.code`).
- Do not weaken assertions to pass; a failing test is reported as a defect.
- Frontend testing is a separate track: see the `frontend-testing-strategy` skill and `docs-hub/quality/frontend-testing-strategy.md`.
