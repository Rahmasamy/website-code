---
name: write-frontend-tests
description: Write DAFA frontend tests (Vitest + Testing Library component/unit tests, Playwright journeys) from a spec's acceptance criteria and UI states, and run them. User-invoked as /write-frontend-tests <spec path or area>.
disable-model-invocation: true
argument-hint: <docs-hub/specs/feature.md or component/page>
---

# /write-frontend-tests

**Purpose and scope:** frontend test files only. **May edit:** `frontend/src/test/**`, `frontend/e2e/**`. **Must not:** change application code (report bugs instead), add test libraries, or change test configs without approval.

**Input:** `$ARGUMENTS`: spec path or area.

**Read first:** the spec's Frontend part, `docs-hub/quality/frontend-testing-strategy.md`, skill `frontend-testing-strategy`, and the code under test.

**Steps:**
1. Use the `flow-frontend-test-author` approach: build a criterion/state → test level → test name mapping.
2. Component/unit tests in `src/test/component/` (or `src/test/unit/`); journeys in `e2e/`. Query by role and label; drive with `userEvent`.
3. Run `npm test`; run `npm run test:e2e` for journeys (needs Chromium installed; report if missing).

**Output:** the mapping table (criterion → test → file), real run results, failing tests reported as suspected defects with evidence. Next: `/manual-frontend-qa`.
