---
title: Accessibility (frontend)
owner: DAFA Frontend
status: draft
last_verified: 2026-12-04
tags: [frontend, accessibility]
related: [../quality/accessibility-checklist.md, localization-and-rtl.md, component-and-design-system.md, ../architecture/nfrs.md]
---

# Accessibility

Target: WCAG 2.1 AA (NFR-ACC-01). Accessibility is a quality requirement in every spec, not a final polish task. Checklist: [accessibility-checklist.md](../quality/accessibility-checklist.md). Patterns: skill `accessible-component-patterns`. Reviewer: `flow-accessibility-reviewer`.

## What exists

- `<html lang="ar" dir="rtl">`; storefront layout provides `<main>` between `NavBar` and `Footer`.
- Global `:focus-visible` outline (`2px solid var(--taupe-dark)`) in `globals.css`; `Button` adds `focus-visible:ring-2`.
- `InputOtp` boxes have Arabic `aria-label`s and an LTR group; the gift card toggle uses `role="switch"` + `aria-checked`.
- Arabic UI strings throughout.

## Gaps found (2026-12-04)

- No `prefers-reduced-motion` handling anywhere (8 `animate-in` usages, transitions).
- `SingleBoxPage` nests a `Button` inside a `Link` for "view cart" (interactive inside interactive).
- Add-to-cart confirmation is visual only (no live region).
- Several components use physical left/right positioning that can misplace icons in RTL.
- No dialog/drawer primitive with focus management (mobile filters use a state flag).
- Raw `<img>` usage: alt text quality must be checked per image.

## Requirements for new work

Semantic landmarks and heading order; keyboard operation with visible focus; accessible names for all controls; error announcements; focus management for dialogs and drawers; meaningful product `alt` from data and `alt=""` for decoration; contrast ≥ 4.5:1; reduced motion; touch targets ≥ 44 px; screen-reader-friendly cart and checkout feedback (`aria-live="polite"`).

## Testing

Testing Library role/label queries and `userEvent` keyboard tests (`src/test/component/`), Playwright keyboard journeys (`e2e/`), and a manual VoiceOver/TalkBack pass in Arabic for new flows.
