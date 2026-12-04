---
name: manual-backend-qa
description: Run the DAFA verification checks and a structured manual QA pass (API calls and UI checklist incl. RTL, mobile, accessibility, states) for a feature, reporting reproducible results. User-invoked as /manual-backend-qa <feature>.
disable-model-invocation: true
argument-hint: <feature or spec path>
---

# /manual-backend-qa

**Scope:** verification only. Do not modify application code. No destructive commands (no DB reset, no rollback, no `lint:fix`), no reading `.env` files.

**Input:** `$ARGUMENTS`: feature or spec path.

**Read first:** the spec's acceptance criteria and test plan, `docs-hub/quality/backend-testing-strategy.md`, `docs-hub/operations/backend-quickstart.md`.

**Steps:**
1. Use the `flow-backend-qa` agent to run the automated checks for the affected app(s) and collect results.
2. API checks (if the backend server is running): exercise each acceptance criterion with HTTP requests (happy path, validation error, unauthenticated, other customer's resource); record status, `error.code` and `X-Correlation-Id`.
3. UI checklist (if frontend changed): Arabic RTL layout, mobile widths (360/390/768px), keyboard navigation and focus, labels and alt text, loading/empty/error/success states, no invented prices or claims. If you cannot open a browser, produce the checklist for the user to run and say so.
4. Map every acceptance criterion to pass / fail / not verified.

**Output:** a results table, reproduction steps for each failure (exact request or UI steps, expected vs actual), and what remains unverified. Next step: `/review-backend`.
