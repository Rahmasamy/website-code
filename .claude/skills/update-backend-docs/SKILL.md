---
name: update-backend-docs
description: Bring DAFA docs, API contract, module docs, decisions log, ADRs, .env.example and CLAUDE.md files in line with the implemented code. User-invoked as /update-backend-docs [feature or area].
disable-model-invocation: true
argument-hint: "[feature, spec path or area]"
---

# /update-backend-docs

**Scope:** documentation files only (`docs-hub/`, `CLAUDE.md` files, `backend/.env.example`, READMEs). No application code.

**Input:** `$ARGUMENTS` (optional): feature or area; default is the current change set.

**Read first:** `docs-hub/INDEX.md`, the spec, the related docs, and the implemented code (source of truth).

**Steps:**
1. Use the `flow-backend-docs-updater` agent approach: update `api-design.md` (endpoints, error codes), `data-model.md` (tables, constraints, indexes), `module-boundaries.md` (status, owned tables, public API), module docs, quickstart and `.env.example` for new variables.
2. Keep the spec's `status: approved` and add an "Implemented on YYYY-MM-DD" note; mark decisions taken in the decisions log; add an ADR for any architecture decision.
3. Set `last_verified` to today on every doc you checked; keep `docs-hub/INDEX.md` complete.
4. Validate: frontmatter parses (title, owner, status, last_verified, tags, related); every relative link you touched resolves to an existing file.

**Output:** list of updated docs, link/frontmatter check results, and any doc that disagrees with code but could not be resolved.
