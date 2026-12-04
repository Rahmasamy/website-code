---
name: review-frontend
description: Review DAFA frontend changes for correctness, structure preservation, Next.js rendering, TypeScript, security, performance, consistency and tests, verifying every finding against the code. User-invoked as /review-frontend [files or spec].
disable-model-invocation: true
argument-hint: "[optional: files, spec path]"
---

# /review-frontend

**Purpose and scope:** review and report. **May edit:** nothing unless the user then asks for fixes. **Must not:** report speculation as a confirmed defect.

**Input:** `$ARGUMENTS` (optional). Default: current uncommitted frontend changes (`git status`, `git diff -- frontend`).

**Read first:** `CLAUDE.md`, `frontend/CLAUDE.md`, the spec, `docs-hub/quality/frontend-quality-gates.md`.

**Steps:**
1. Determine the change set and read the surrounding code.
2. Run `flow-frontend-code-reviewer`. For substantial changes, run specialists in parallel on separate dimensions: `flow-typescript-reviewer`, `flow-accessibility-reviewer`, `flow-brand-ux-reviewer`, `flow-catalog-experience-reviewer` (catalog/box pages), `flow-product-catalog-reviewer` (product content and claims).
3. **Verify every finding yourself** (exact lines, concrete failing scenario). Discard or downgrade anything unconfirmed.
4. Deduplicate and rank: blocker, major, minor, nit.

**Output:** findings with `file:line`, problem, scenario, fix; then what was checked and found correct. Next: `/review-accessibility` or `/review-performance` when relevant, then `/update-frontend-docs`.
