---
title: Backend quality gates
owner: DAFA Engineering
status: draft
last_verified: 2026-12-04
tags: [quality, backend, definition-of-done]
related: [frontend-quality-gates.md, backend-testing-strategy.md, ../backend/backend-overview.md, ../architecture/nfrs.md]
---

# Backend quality gates

A backend change is done when every gate below passes. Mirror of [frontend-quality-gates.md](frontend-quality-gates.md).

| Gate | Check | How | Blocking |
|---|---|---|---|
| Spec | Matches the approved spec's Backend part | Review against acceptance criteria | Yes |
| Structure | Existing module layout (`app/<module>/{routes.ts, controller, service, repository, dto, entity, errors.ts, enums.ts, constants.ts}`); no duplicate folders | [existing-folder-structure.md](../backend/existing-folder-structure.md) | Yes |
| Boundaries | No cross-module repository/table access; one-way dependencies | skill `modular-monolith-boundaries`, `flow-backend-code-reviewer` | Yes |
| Rules | `backend/CLAUDE.md` rules: no `SELECT *`, no column defaults, `HttpStatus`, error classes, constants, logger, time utils, config from `env` | `flow-backend-code-reviewer` | Yes |
| Types | `npm run typecheck` passes | — | Yes |
| Unit tests | `npm test` passes; business rules covered | [backend-testing-strategy.md](backend-testing-strategy.md) | Yes |
| Integration tests | `npm run test:integration` passes when SQL, migrations or HTTP behavior changed | Test DB + Redis | Yes (when applicable) |
| Build | `npm run build` passes | — | Yes |
| Security | Authorization on every protected route, ownership in queries, validation, rate limits, no sensitive data in logs | skill `backend-security-and-authorization` | Yes |
| Data integrity | Integer money, transactions, idempotency, snapshots | `flow-commerce-reviewer` for commerce changes | Yes |
| Migrations | Raw SQL, reversible, naming conventions, no defaults | skill `write-migration` | Yes |
| Docs | Module doc in `docs-hub/backend/<module>/` current; API contract, data model, module boundaries, `.env.example` updated | `/update-backend-docs` | Yes |
| Lint | `npm run lint` | **Skipped until an ESLint config is approved** | No (not available) |

The final report lists changed files, each check with its real result, skipped checks with reasons, and known limitations.
