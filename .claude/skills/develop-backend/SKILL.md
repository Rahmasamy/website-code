---
name: develop-backend
description: Implement the Backend part of an approved DAFA spec in backend/ within the modular monolith, then run the backend checks. User-invoked as /develop-backend <spec path or feature>.
disable-model-invocation: true
argument-hint: <docs-hub/specs/feature.md>
---

# /develop-backend

**Purpose and scope:** implement only the Backend part of an approved spec, inside `backend/`. **May edit:** backend source, migrations and backend tests the change needs. **Must not:** touch `frontend/`, refactor beyond the spec, add dependencies, reset databases, commit or push.

**Input:** `$ARGUMENTS`: path to a spec in `docs-hub/specs/` (or a feature name to locate it).

**Gate before starting:** the spec frontmatter says `status: approved`; it does not depend on an open decision. Otherwise stop and ask.

**Read first:** the spec, `CLAUDE.md`, `backend/CLAUDE.md`, `docs-hub/backend/backend-overview.md`, and the skills it needs (`modular-monolith-boundaries`, `write-migration`, `backend-api-contract-discipline`, `backend-security-and-authorization`, commerce skills as relevant).

**Steps:**
1. Break the Backend part into an ordered task list (migration → repository → service → controller/routes → DI registration). Share it briefly.
2. Implement following the `flow-backend-developer` agent's rules. For design questions consult `flow-backend-architect`. Parallel agents only for tasks on different files with agreed interfaces; the main agent integrates.
3. If the spec is wrong or incomplete, stop and report the gap instead of improvising business rules.
4. Verify in `backend/`: `npm run typecheck`, `npm test`, `npm run test:integration` (if SQL/HTTP changed and the test DB is available), `npm run build`.

**Output:** changed files, what each change does, each check with its real result, deviations from the spec (should be none) and known limitations. Next: `/write-backend-tests`, then the frontend track if the spec has a Frontend part.

Never claim a check passed unless it ran in this session.
