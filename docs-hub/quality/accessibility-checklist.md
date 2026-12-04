---
title: Accessibility checklist
owner: DAFA Frontend
status: draft
last_verified: 2026-12-04
tags: [quality, accessibility, frontend]
related: [../frontend/accessibility.md, frontend-quality-gates.md, frontend-testing-strategy.md]
---

# Accessibility checklist (WCAG 2.1 AA)

Use per page or component in `/review-accessibility` and `/manual-frontend-qa`. Patterns: skill `accessible-component-patterns`; background: [accessibility.md](../frontend/accessibility.md).

## Structure
- [ ] Landmarks: `header`, `nav`, `main` (from `src/app/(root)/layout.tsx`), `footer`.
- [ ] Exactly one `h1`; headings in order.
- [ ] Page `title` unique and in Arabic.

## Keyboard and focus
- [ ] Every action reachable with Tab and operable with Enter/Space.
- [ ] Visible focus (global `:focus-visible` outline in `globals.css` not suppressed).
- [ ] Logical tab order in RTL; no keyboard traps.
- [ ] Dialogs/drawers: focus moves in, is trapped, Escape closes, focus returns.

## Names, labels and content
- [ ] Inputs have visible labels; hints/errors linked with `aria-describedby`; `aria-invalid` on error.
- [ ] Icon-only buttons have `aria-label`; decorative icons `aria-hidden`.
- [ ] Product images have meaningful `alt` from data; decorative images `alt=""`.
- [ ] Buttons for actions, links for navigation; no button nested in a link.

## Feedback
- [ ] Cart and checkout updates announced (`aria-live="polite"`).
- [ ] Errors are announced and do not clear user input.
- [ ] Status is not conveyed by color alone.

## Visual and motion
- [ ] Text contrast ≥ 4.5:1 (≥ 3:1 for large text) on cream/sage/rose backgrounds.
- [ ] Animations respect `prefers-reduced-motion` (`motion-reduce:` variants).
- [ ] Content reflows at 320 px without horizontal scroll; zoom to 200% works.
- [ ] Touch targets ≥ 44×44 px.

## Language and direction
- [ ] `lang="ar"` and `dir="rtl"` on `<html>`; English fragments marked `lang="en"`.
- [ ] LTR islands only for codes, emails, phones, URLs.

## Verified by
- [ ] Testing Library role/label queries and keyboard tests (`npm test`).
- [ ] Playwright keyboard walk-through where relevant (`npm run test:e2e`).
- [ ] Manual screen-reader pass (VoiceOver or TalkBack in Arabic) for new flows; record what was not verified.
