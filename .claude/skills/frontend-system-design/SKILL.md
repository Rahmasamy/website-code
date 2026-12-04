---
name: frontend-system-design
description: Interactive DAFA frontend design session - routes and layouts, server/client boundaries, listing and filtering, product and gift-box pages, cart and checkout UX, API integration, state and caching, forms, Arabic/English and RTL, images, SEO, performance, accessibility, testing. Decisions recorded as ADRs. User-invoked as /frontend-system-design <topic>.
disable-model-invocation: true
argument-hint: <design topic, e.g. "product listing filters and URL state">
---

# /frontend-system-design

**Purpose and scope:** frontend design decisions and documentation only (backend/system topics use `/backend-system-design`). **May edit:** `docs-hub/frontend/`, frontend UX docs in `docs-hub/product/`, `docs-hub/adr/`, the decisions log, `docs-hub/INDEX.md`. **Must not:** implement features, change source, install dependencies or change config.

**Input:** `$ARGUMENTS` (topic).

**Read first:** `CLAUDE.md`, `frontend/CLAUDE.md`, `docs-hub/frontend/*.md`, ADR-0009/0010, `docs-hub/architecture/api-design.md` and `system-design.md` §3, the decisions log in `docs-hub/product/product-requirements.md`, and version-matched Next.js docs in `frontend/node_modules/next/dist/docs/`. Use `flow-frontend-architect` for analysis.

**Steps (inline, interactive):**
1. Inspect the current implementation for the topic and summarize it with file references.
2. Preserve the existing folder structure and conventions in every option.
3. Ask **one focused question at a time**.
4. Present **2 to 3 options** only when a genuine decision exists, with repository evidence and trade-offs (complexity, maintainability, performance, accessibility, security, cost).
5. **Recommend one** with evidence.
6. **Wait for the user's decision.**
7. Record the approved decision as a new ADR `docs-hub/adr/NNNN-<slug>.md` and mark it in the decisions log.
8. Update the affected frontend docs and `docs-hub/INDEX.md`. If the decision needs backend work or an API change, note it for `/backend-system-design` / `/construct-spec`.

**Decisions that always need explicit approval:** router or folder-structure changes; adding a state, data-fetching, form/validation, component, i18n, analytics, CMS or E2E/visual-testing library; a custom gift-box builder; an admin frontend; rendering, caching or deployment changes.

**Output:** ADR and doc changes, plus a chat summary of decisions and open questions.
