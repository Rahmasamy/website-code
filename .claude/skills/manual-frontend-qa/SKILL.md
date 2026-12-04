---
name: manual-frontend-qa
description: Run the DAFA frontend checks plus a structured manual QA pass (RTL, mobile widths, keyboard, screen-reader cues, states, content trust) for a feature, reporting reproducible results. User-invoked as /manual-frontend-qa <feature or spec>.
disable-model-invocation: true
argument-hint: <feature or spec path>
---

# /manual-frontend-qa

**Purpose and scope:** verification only. **May edit:** nothing. **Must not:** modify code, run destructive commands, or read `.env*` files.

**Input:** `$ARGUMENTS`: feature or spec path.

**Read first:** the spec's acceptance criteria and test plan, `docs-hub/quality/frontend-testing-strategy.md`, `docs-hub/quality/frontend-quality-gates.md`, `docs-hub/quality/accessibility-checklist.md`, `docs-hub/operations/frontend-quickstart.md`.

**Steps:**
1. Run the automated checks with `flow-frontend-qa` (typecheck, Vitest, build, Playwright).
2. Manual checklist per affected page (use Playwright or a browser if available; otherwise produce the checklist for the user and say so):
   - Arabic RTL layout and reading order; `dir="ltr"` islands for codes, emails, phones.
   - Widths 360, 390, 768, 1280 px: no overflow, readable type, reachable actions.
   - Keyboard: tab order, visible focus, Escape closes overlays, no traps.
   - States: loading, empty, error, success, disabled; long Arabic text.
   - Trust: no invented prices, ratings or claims; prices and availability from data.
3. Map every acceptance criterion to pass / fail / not verified.

**Output:** results table, reproduction steps for each failure (page, viewport, steps, expected vs actual), and what remains unverified. Next: `/review-frontend`.
