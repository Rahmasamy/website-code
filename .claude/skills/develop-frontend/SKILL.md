---
name: develop-frontend
description: Implement the Frontend part of an approved DAFA spec in frontend/ using the existing structure, components and tokens, then run the frontend checks. User-invoked as /develop-frontend <spec path or feature>.
disable-model-invocation: true
argument-hint: <docs-hub/specs/feature.md>
---

# /develop-frontend

**Purpose and scope:** implement only the Frontend part of an approved spec, inside `frontend/`. **May edit:** frontend source files and frontend tests the change needs, inside existing folders. **Must not:** touch `backend/`, create/rename/move folders without approval, add dependencies, change `package.json`/lockfile/`tsconfig.json`/`next.config.ts`/lint config, invent endpoints, commit or push.

**Input:** `$ARGUMENTS`: path to a spec in `docs-hub/specs/`.

**Gate before starting:** spec `status: approved`; required API endpoints exist (or the spec explicitly scopes UI-only work); no open decision blocks it. Otherwise stop and ask.

**Read first:** the spec, `CLAUDE.md`, `frontend/CLAUDE.md`, `docs-hub/frontend/existing-folder-structure.md`, and skills `preserve-existing-frontend-structure`, `nextjs-project-conventions`, `server-client-component-boundaries`, plus the UX skills the feature needs.

**Steps:**
1. List the files to change (existing paths first) and the server/client decision per component. Share it briefly.
2. Route, layout, metadata and data-loading work follows `flow-nextjs-engineer`; components and styling follow `flow-ui-implementer`. Parallel only for different files with agreed props/contracts; the main agent integrates.
3. Handle loading, empty, error, success and disabled states; RTL; keyboard; mobile.
4. If the spec is wrong or incomplete, stop and report instead of improvising.
5. Verify in `frontend/`: `npm run typecheck`, `npm test`, `npm run build`; `npm run test:e2e` if a journey changed. Report `npm run lint` as skipped (no ESLint config).

**Output:** changed files, server/client decisions, each check with its real result, deviations (should be none), and what needs manual QA. Next: `/write-frontend-tests`.

Never claim a check passed unless it ran in this session.
