---
name: write-backend-tests
description: Write automated tests for a DAFA feature from its spec's business rules and acceptance criteria, and run them. User-invoked as /write-backend-tests <spec path or area>.
disable-model-invocation: true
argument-hint: <docs-hub/specs/feature.md or code area>
---

# /write-backend-tests

**Scope:** test files (and test helpers) only. Do not change application code; if a test reveals a bug, report it.

**Input:** `$ARGUMENTS`: spec path or area.

**Read first:** the spec, `docs-hub/quality/backend-testing-strategy.md`, the `backend-testing-strategy` skill, and the code under test.

**Steps:**
1. Use the `flow-backend-test-author` agent approach: build a rule → test mapping table from the spec (business rules, invariants, acceptance criteria).
2. Add authorization (401/403/404-not-owned), validation and error-path cases; commerce integrity cases where relevant.
3. Write backend unit tests in `backend/src/test/unit/` and integration tests in `backend/src/test/integration/<area>/`. Frontend: write a manual checklist (no runner installed).
4. Run `npm test` and, if the test DB and Redis are available, `npm run test:integration`.

**Output:** the mapping table (rule → test name → file), real run results, and any failing tests reported as suspected defects with evidence. Next step: `/manual-backend-qa`.
