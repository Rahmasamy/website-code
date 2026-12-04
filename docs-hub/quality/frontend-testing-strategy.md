---
title: Frontend testing strategy
owner: DAFA Frontend
status: draft
last_verified: 2026-12-04
tags: [quality, testing, frontend]
related: [backend-testing-strategy.md, frontend-quality-gates.md, accessibility-checklist.md, ../operations/frontend-quickstart.md, ../adr/0011-mirrored-ai-workflow-and-frontend-testing.md]
---

# Frontend testing strategy

Mirror of [backend-testing-strategy.md](backend-testing-strategy.md). Tools approved and installed on 2026-12-04 ([ADR-0011](../adr/0011-mirrored-ai-workflow-and-frontend-testing.md)).

## Layers (run in `frontend/`)

| # | Layer | Tool | Location | Command | Status |
|---|---|---|---|---|---|
| 1 | Type checking | TypeScript 7 (`strict`) | whole project | `npm run typecheck` | Passing |
| 2 | Linting / formatting | ESLint / Prettier | — | `npm run lint` | **Not configured** (empty `eslint.config.mjs`, ESLint not installed; no Prettier). Decision pending |
| 3 | Unit | Vitest 5 | `src/test/unit/*.test.ts` | `npm test` | Ready (no unit suites yet) |
| 4 | Component | Vitest + Testing Library + jest-dom, jsdom | `src/test/component/*.test.tsx` | `npm test` / `npm run test:watch` | `InputOtp`, `Button` suites |
| 5 | Integration (API) | Vitest with mocked documented responses, or Playwright `page.route` | — | — | After API integration starts |
| 6 | End-to-end | Playwright 1.65 (`mobile-chrome` Pixel 7, `desktop-chrome`, locale `ar-EG`) | `e2e/*.spec.ts` | `npm run test:e2e` | Storefront smoke suite |
| 7 | Accessibility | Role/label queries + keyboard tests; manual screen-reader pass | tests + [checklist](accessibility-checklist.md) | — | Partial |
| 8 | Visual regression | — | — | — | Not adopted (decision if needed) |
| — | Build | Next.js | — | `npm run build` | Passing |

Configuration: `frontend/vitest.config.mts` (jsdom, aliases mirroring `tsconfig.json`, setup `src/test/setup.ts`), `frontend/playwright.config.ts` (reuses a running dev server on port 3000 or starts `next dev`; `E2E_PORT` overrides the port; `E2E_USE_START=1` uses `next start` after a build). Install the browser once with `npx playwright install chromium`.

## What each frontend change must test

1. Every acceptance criterion in the spec's Frontend part.
2. UI states: loading, empty, error, success, disabled.
3. Keyboard operation and accessible names (query by role/label).
4. RTL-specific behavior where relevant (LTR islands for codes, phones, emails).
5. For commerce flows: prices and availability shown from the API; double-submit prevented; personalization preserved.

## Journeys to cover as features land

Browse collections · filter by age stage · open a product detail page · view a gift box and its included items · personalize a box · add, remove and update cart items · handle an unavailable product · checkout up to the supported integration boundary · order confirmation · order history · Arabic/RTL.

## Rules

- Query by what users perceive (role, label, text); test IDs only when there is no accessible handle.
- Assert behavior, not mock prices or marketing copy that will change.
- Mock only documented API responses; never invent contracts in tests.
- Report real results; skipped checks are reported with the reason. Never weaken an assertion to pass.
- Agents: `flow-frontend-test-author` writes tests; `flow-frontend-qa` runs checks.
