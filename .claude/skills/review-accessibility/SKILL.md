---
name: review-accessibility
description: Focused WCAG 2.1 AA accessibility review of DAFA frontend pages or components - semantics, keyboard, focus, labels, contrast, motion, touch targets, RTL and cart/checkout announcements. User-invoked as /review-accessibility [page, component or spec].
disable-model-invocation: true
argument-hint: "[page route, component path or spec]"
---

# /review-accessibility

**Purpose and scope:** accessibility review and report. **May edit:** nothing unless the user asks for fixes afterwards.

**Input:** `$ARGUMENTS`: route (e.g. `/shop`), component path or spec. Default: current frontend changes.

**Read first:** `docs-hub/frontend/accessibility.md`, `docs-hub/quality/accessibility-checklist.md`, `docs-hub/frontend/localization-and-rtl.md`, skill `accessible-component-patterns`.

**Steps:**
1. Run `flow-accessibility-reviewer` on the target.
2. Where possible, confirm with tests: Testing Library role/label queries (`npm test`) or a Playwright keyboard walk-through (`npm run test:e2e`). Automated checks are partial; list what needs a manual screen-reader pass (VoiceOver/TalkBack in Arabic).
3. Verify each finding against the code.

**Output:** findings with `file:line`, WCAG criterion, affected users, fix; then the checklist items that passed and those not verifiable automatically.
