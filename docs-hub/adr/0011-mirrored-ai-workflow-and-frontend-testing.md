---
title: "ADR-0011: Mirrored backend/frontend AI workflow and frontend test tooling"
owner: DAFA Engineering
status: approved
last_verified: 2026-12-04
tags: [adr, workflow, testing, frontend, backend]
related: [../quality/frontend-testing-strategy.md, ../quality/backend-testing-strategy.md, 0009-preserve-existing-frontend-structure.md]
---

# ADR-0011: Mirrored backend/frontend AI workflow and frontend test tooling

- **Status:** Accepted (2026-12-04)
- **Deciders:** Project owner

## Context

The project has a backend (Express) and a frontend (Next.js) in one folder with a shared `.claude/` and `docs-hub/`. The first AI workflow was backend-centric with a single generic frontend developer agent. The owner wants the same workflow for both apps, separated per app, with real testing on both sides. The frontend had no test runner.

## Decision

- **One flow, two tracks.** Shared: `/brainstorm`, `/construct-spec` (one spec with Backend and Frontend parts), `/develop-feature-e2e`. Mirrored: `/backend-system-design` ↔ `/frontend-system-design`, `/develop-backend` ↔ `/develop-frontend`, `/write-backend-tests` ↔ `/write-frontend-tests`, `/manual-backend-qa` ↔ `/manual-frontend-qa`, `/review-backend` ↔ `/review-frontend` (+ `/review-accessibility`, `/review-performance`), `/update-backend-docs` ↔ `/update-frontend-docs`.
- **Mirrored agents** `flow-backend-*` and `flow-frontend-*` (architect, implementer, test author, QA, code reviewer, docs updater) plus specialist reviewers; `flow-frontend-developer` removed; generic agents renamed to `flow-backend-*`.
- **Mirrored skills and docs**: `backend-*`/`frontend-*` testing, API-contract and security skills; `docs-hub/backend/` and `docs-hub/frontend/`; backend/frontend testing strategies, quality gates and quickstarts. Everything stays in the shared root `.claude/` (loaded when Claude Code starts in `website-code/`).
- **Frontend test tooling** (dev dependencies): Vitest 5 + `@vitejs/plugin-react`, Testing Library (`react`, `dom`, `jest-dom`, `user-event`), jsdom, Playwright 1.65 (Chromium). Scripts: `typecheck`, `test`, `test:watch`, `test:e2e`. Tests in `frontend/src/test/` and `frontend/e2e/` (approved exception to ADR-0009).

## Consequences

- Each app has the same lifecycle, gates and evidence requirements; reviewers specialise per stack.
- Frontend changes can now be verified with component tests and browser journeys; the first component tests caught a regression in the OTP input fix.
- ESLint remains unconfigured on both apps (decision pending); lint is reported as skipped in both tracks.
