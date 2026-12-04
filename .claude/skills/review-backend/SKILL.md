---
name: review-backend
description: Review DAFA changes for correctness, security, module boundaries, data integrity, frontend UX and test coverage, verifying every finding against the code. User-invoked as /review-backend [files, branch or spec].
disable-model-invocation: true
argument-hint: "[optional: files, spec path]"
---

# /review-backend

**Scope:** review and report. Do not edit files unless the user then asks for fixes.

**Input:** `$ARGUMENTS` (optional). Default: the current uncommitted changes (`git status`, `git diff`).

**Read first:** `CLAUDE.md`, app `CLAUDE.md` files, the spec, `docs-hub/architecture/module-boundaries.md`.

**Steps:**
1. Determine the change set and read the full surrounding code.
2. Run `flow-backend-code-reviewer` for general review. For substantial changes, independent reviewers may run in parallel on separate dimensions: correctness and business rules; security and authorization; module boundaries; data integrity/inventory/pricing (`flow-commerce-reviewer`); product content and claims (`flow-product-catalog-reviewer`); frontend UX/accessibility; API compatibility and test coverage.
3. **Verify every finding yourself** against the actual code (exact lines, a concrete failing input or interleaving). Discard or downgrade anything speculative; never report speculation as a confirmed defect.
4. Deduplicate and rank: blocker, major, minor, nit.

**Output:** findings with `file:line`, problem, failure scenario, suggested fix; then a short list of what was checked and found correct. Next step after fixes: `/update-backend-docs`.
