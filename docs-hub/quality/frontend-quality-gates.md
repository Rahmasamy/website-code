---
title: Frontend quality gates
owner: DAFA Frontend
status: draft
last_verified: 2026-12-04
tags: [quality, frontend, definition-of-done]
related: [backend-quality-gates.md, frontend-testing-strategy.md, accessibility-checklist.md, ../frontend/frontend-overview.md]
---

# Frontend quality gates

A frontend change is done when every gate below passes. Mirror of [backend-quality-gates.md](backend-quality-gates.md).

| Gate | Check | How | Blocking |
|---|---|---|---|
| Spec | Matches the approved spec's Frontend part | Review against acceptance criteria | Yes |
| Structure | No new/renamed/moved folders without approval; code in existing locations | [existing-folder-structure.md](../frontend/existing-folder-structure.md), `flow-frontend-code-reviewer` | Yes |
| Reuse | Existing components and Tailwind tokens used; no new hex values or non-generated classes | [component-and-design-system.md](../frontend/component-and-design-system.md) | Yes |
| Rendering | Server Components by default; each `"use client"` justified; no unexpected dynamic routes | `npm run build` route table, ADR-0010 | Yes |
| Types | `npm run typecheck` passes; no `any`/unsafe casts | `flow-typescript-reviewer` | Yes |
| Tests | `npm test` passes; new behavior covered; `npm run test:e2e` passes when a journey changed | [frontend-testing-strategy.md](frontend-testing-strategy.md) | Yes |
| Build | `npm run build` passes | — | Yes |
| States | Loading, empty, error, success, disabled handled | Manual QA / tests | Yes |
| Accessibility | [Checklist](accessibility-checklist.md) items for the change pass | `/review-accessibility` | Yes for blockers |
| RTL and responsive | Correct at 360, 390, 768, 1280 px in Arabic RTL | `/manual-frontend-qa` | Yes |
| Trust | No invented prices, ratings, stock or claims; prices/availability from the API | `brand-content-integrity`, `flow-brand-ux-reviewer` | Yes |
| Security and privacy | No secrets in `NEXT_PUBLIC_*`, no personal data in storage/logs, safe external links | `frontend-security-and-privacy` | Yes |
| Docs | Frontend docs and `frontend/CLAUDE.md` updated | `/update-frontend-docs` | Yes |
| Lint | `npm run lint` | **Skipped until ESLint is configured** (report as skipped) | No (not available) |

The final report lists changed files, each check with its real result, skipped checks with reasons, and known limitations.
