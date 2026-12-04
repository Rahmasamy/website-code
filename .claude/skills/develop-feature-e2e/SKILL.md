---
name: develop-feature-e2e
description: Run the full DAFA feature lifecycle across both tracks with approval gates - brainstorm, spec, then the backend track and the frontend track (design, develop, tests, QA, review, docs). User-invoked as /develop-feature-e2e <feature idea>.
disable-model-invocation: true
argument-hint: <feature idea>
---

# /develop-feature-e2e

**Purpose and scope:** one feature, end to end, pausing at every gate. Never skip a gate because the work "looks simple". Each phase may edit only what its command allows.

**Input:** `$ARGUMENTS`: the feature idea.

**Lifecycle:**

| Phase | Backend track | Frontend track | Gate |
|---|---|---|---|
| 1. Brainstorm | `/brainstorm` (shared) | | User confirms the direction |
| 2. Design (if needed) | `/backend-system-design` | `/frontend-system-design` | User decides; ADR recorded |
| 3. Spec | `/construct-spec` (shared, Backend + Frontend parts) | | **User approves the spec** |
| 4. Develop | `/develop-backend` | `/develop-frontend` | Track checks run; failures fixed or reported |
| 5. Tests | `/write-backend-tests` | `/write-frontend-tests` | Rule → test mapping complete; tests pass |
| 6. QA | `/manual-backend-qa` | `/manual-frontend-qa` | Acceptance criteria pass or failures accepted by the user |
| 7. Review | `/review-backend` | `/review-frontend`, `/review-accessibility`, `/review-performance` (when relevant) | No open blockers/majors |
| 8. Docs | `/update-backend-docs` | `/update-frontend-docs` | Docs and links valid |

Order: run the backend track through review first when the frontend depends on new endpoints; then the frontend track against the real API. Tracks with no changes in the spec are skipped and reported as skipped.

**Rules:**
- Read `CLAUDE.md` and the track's `CLAUDE.md` before each phase.
- Ask one focused question at a time when a business decision is missing; stop if the feature depends on an open decision.
- Parallel agents only for independent research/review, or implementation on different files after interfaces are agreed (e.g. backend and frontend once the API contract is fixed). The main agent owns integration and final verification.
- No commits, pushes, deploys, dependency installs or destructive commands unless the user explicitly asks.

**Final report:** per track: what was built, changed files, every check executed with real results, acceptance-criteria status, docs updated, known limitations and follow-ups.
