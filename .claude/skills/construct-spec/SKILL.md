---
name: construct-spec
description: Write one implementation-ready DAFA feature specification in docs-hub/specs/ with a shared part plus separate Backend and Frontend parts, then stop for approval. User-invoked as /construct-spec <feature>.
disable-model-invocation: true
argument-hint: <feature name>
---

# /construct-spec

**Purpose and scope:** create or update one spec file `docs-hub/specs/<feature-slug>.md`. **May edit:** that spec and `docs-hub/INDEX.md`. **Must not:** write application code or mark the spec approved.

**Input:** `$ARGUMENTS` (feature) plus the brainstorm outcome or requirement from the conversation.

**Read first:** `CLAUDE.md`, `backend/CLAUDE.md`, `frontend/CLAUDE.md`, `docs-hub/INDEX.md`, `docs-hub/architecture/module-boundaries.md`, `api-design.md`, `data-model.md`, `docs-hub/frontend/existing-folder-structure.md`, the decisions log and relevant product docs. Inspect the code the feature touches on both sides.

**Spec layout** (drafted by the `flow-spec-author` agent):
- **Shared:** problem and value; actors and user stories; scope and non-goals; business rules and invariants (numbered, testable); API contract (method, path, auth, request, response, error codes); acceptance criteria (Given/When/Then); assumptions and open questions.
- **Backend part:** data changes (tables, columns, limits, constraints, indexes, owning module); module ownership and cross-module calls; authorization and validation; errors and edge cases; backend test plan; backend docs to update. Omit if the feature has no backend change.
- **Frontend part:** existing routes and components affected (real paths); server/client component decisions; UX behavior and loading/empty/error/success/disabled states; responsive and RTL behavior; accessibility requirements; state and form behavior; SEO/metadata and performance impact; security and privacy; frontend test plan (Vitest component, Playwright journey); frontend docs to update. Omit if the feature has no frontend change.

**Steps:**
1. Draft with `flow-spec-author`.
2. Verify against the code: every path, table, module, route and component named exists or is clearly marked new; endpoints follow the API conventions; no cross-module table access; no new frontend folder without an explicit approval note.
3. Mark dependencies on open decisions as blocked.
4. Set `status: draft`; add the spec to the "Feature specs" section of `docs-hub/INDEX.md`.

**Output:** the spec path and a short summary with the open questions.

**Gate:** **stop and wait for explicit approval.** Only the user changes `status` to `approved`. `/develop-backend` and `/develop-frontend` refuse unapproved specs.
