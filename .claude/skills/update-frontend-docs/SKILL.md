---
name: update-frontend-docs
description: Bring DAFA frontend docs, frontend/CLAUDE.md, UX docs, quality docs and frontend ADRs in line with the implemented frontend code. User-invoked as /update-frontend-docs [feature or area].
disable-model-invocation: true
argument-hint: "[feature, spec path or area]"
---

# /update-frontend-docs

**Purpose and scope:** frontend documentation only. **May edit:** `docs-hub/frontend/`, frontend UX docs in `docs-hub/product/`, `docs-hub/quality/frontend-*.md`, `docs-hub/quality/accessibility-checklist.md`, `docs-hub/operations/frontend-quickstart.md`, `frontend/CLAUDE.md`, `docs-hub/INDEX.md`, new ADRs. **Must not:** edit source code or backend docs.

**Input:** `$ARGUMENTS` (optional): feature or area; default is the current frontend change set.

**Read first:** `docs-hub/INDEX.md`, the spec, the related frontend docs, and the implemented code (source of truth).

**Steps:**
1. Use the `flow-frontend-docs-updater` approach to update the affected docs (folder structure, routing and rendering, components and tokens, API integration, state and forms, RTL, SEO, performance).
2. Mark the spec "Implemented on YYYY-MM-DD" (frontend part); add an ADR for any approved frontend architecture decision.
3. Set `last_verified` to today on every doc checked; keep `docs-hub/INDEX.md` complete.
4. Validate frontmatter and that every relative link touched resolves.

**Output:** updated docs, link/frontmatter check results, and any doc that disagrees with the code but could not be resolved.
