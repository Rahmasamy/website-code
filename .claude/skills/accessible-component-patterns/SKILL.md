---
name: accessible-component-patterns
description: Accessible implementation patterns for DAFA components - buttons vs links, form fields and errors, OTP input, toggles/switches, accordions, dialogs/drawers, carousels, live regions for cart feedback, images and motion. Use when building or reviewing interactive UI.
---

# Accessible component patterns (WCAG 2.1 AA)

References: `docs-hub/frontend/accessibility.md`, `docs-hub/quality/accessibility-checklist.md`.

| Pattern | Do |
|---|---|
| Action vs navigation | `<button type="button">` for actions, `<Link>`/`<a>` for navigation. Never a clickable `div`. Do not nest a `<button>` inside a `<Link>` (current `SingleBoxPage` wraps `Button` in `Link` for "view cart": render a styled link instead when touching it). |
| Icon-only button | `aria-label` in Arabic; icon `aria-hidden="true"`. |
| Form field | Visible `<label htmlFor>`; hint and error linked with `aria-describedby`; `aria-invalid` on error; never placeholder-only labels. |
| Form submit errors | Focus the first invalid field or an error summary; keep user input. |
| OTP | One labelled input per digit (`aria-label="رقم التحقق n"`), `inputMode="numeric"`, `autoComplete="one-time-code"`, LTR group, paste supported (see `Input/InputOtp.tsx`). |
| Toggle | `role="switch"` + `aria-checked` (pattern in `SingleBoxPage` gift card) or a native checkbox. |
| Accordion | Header is a `button` with `aria-expanded` and `aria-controls`. |
| Dialog / drawer (mobile filters, cart drawer) | `role="dialog"`, `aria-modal`, labelled title; focus moves in and is trapped; Escape closes; focus returns to the trigger; background not scrollable. |
| Carousel / slider | Pause control if auto-playing; keyboard operable; slide status announced. |
| Cart / checkout feedback | `aria-live="polite"` region announces "added to cart", quantity changes, price updates and errors. |
| Images | Product images: meaningful `alt` from product data; decorative: `alt=""`. |
| Motion | `motion-reduce:` variants; no essential information conveyed only by animation. |
| Touch targets | At least 44×44 px on mobile. |
| Headings | One `h1` per page; no skipped levels for styling. |

Test with Testing Library role/label queries and `userEvent` keyboard interactions (`src/test/component/`).
