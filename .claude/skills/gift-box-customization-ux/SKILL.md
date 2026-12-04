---
name: gift-box-customization-ux
description: UX rules for DAFA gift-box pages - included items and quantities, optional add-ons, box age stages, personalization (baby name, gift message, card, packaging), validation, cart preservation and availability. Use when building or reviewing box detail, personalization or cart UI.
---

# Gift-box customization UX

References: `docs-hub/product/gift-box-experience.md`, `docs-hub/product/gift-box-strategy.md`, ADR-0005 (fixed box price, availability from components), ADR-0008 (custom box builder is phase 2).

## Box page

- Show what is **included** (name and quantity per item) separately from **optional add-ons**; never mix them in one list.
- Show the box's age stages (intersection of its items) and link item details where available.
- Price and availability come from the API; an unavailable box disables "add to cart" and says why.
- Current implementation: `src/modules/SingleBox/SingleBoxPage.tsx` (gift card toggle with `role="switch"`/`aria-checked`, gift message with a 150-character counter, quantity stepper, care/shipping accordions) on mock data.

## Personalization

- Fields only when the box enables them: baby's name, gift message, card on/off, packaging option.
- Show limits before typing (character counter), validate allowed characters (Arabic/Latin letters, digits, basic punctuation; decided with the backend spec) and show errors next to the field with `aria-describedby`.
- Preview text exactly as it will be printed; no auto-correction.
- Personalization is private: never log it, put it in analytics or in URLs.
- Preserve personalization exactly through cart and checkout; editing in the cart re-validates.

## Add to cart

- Adding to cart does not reserve stock; say so only if needed, never imply reservation.
- Confirmation is announced (`aria-live="polite"`) and offers "view cart"; no decorative icons in the confirmation button (decision 2026-12-04).
- Prevent double submission while a request is pending.
- The custom "Build your own box" builder is **not** in the first release; do not build it.
