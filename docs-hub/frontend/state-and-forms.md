---
title: State and forms
owner: DAFA Frontend
status: draft
last_verified: 2026-12-04
tags: [frontend, state, forms]
related: [data-fetching-and-api-integration.md, accessibility.md, typescript-standards.md]
---

# State and forms

## Current state

- All state is local `useState` in page modules: shop filters/sort/mobile drawer (`ShopBoxesPage`), quantity, gift card, gift message, accordions and "added" flag (`SingleBoxPage`), favorites list (`FavoritesPage`), OTP/form fields (auth forms). No global store, no URL state, no form or schema library. `src/modules/auth/store/auth.store.ts` is a placeholder.

## Target conventions

| State kind | Where it lives |
|---|---|
| Server data (catalog, cart, orders, profile) | Fetched from the API; the backend is the source of truth |
| Filters, sort, pagination | URL query string (shareable, back-button safe) |
| Cart | Backend cart (guest cookie or user, ADR-0006); UI reflects backend responses |
| Auth | Derived from the backend (`GET /api/user/me`); no tokens in JS |
| UI-only (open drawers, accordions, steppers) | Local component state |

## Forms

- Use the existing pattern (controlled inputs with `Input`/`InputOtp`) until a form/validation library is approved.
- Client validation for usability (required fields, formats, lengths matching backend limits); the backend validates authoritatively and returns `VALIDATION_FAILED` with `details[{field, messages}]`, mapped to field errors.
- Field-level errors with `aria-describedby`/`aria-invalid`; an error summary for long forms (checkout).
- Preserve input after recoverable errors.
- Prevent duplicate submissions: disable submit while pending (`Button isLoading`), idempotency key for order placement.
- Explicit pending, success and failure states.
- No business-critical calculations only in the browser (totals, discounts, delivery fees come from the API).

## Cart and checkout specifics

Show backend-confirmed prices; handle changed or unavailable products with a clear message before placing the order; adding to cart does not reserve stock; preserve personalization exactly; explain delivery fees (zone-based, ADR-0003) and totals transparently.

## Pending decisions

Form library (e.g. React Hook Form) and schema library (e.g. Zod) for the frontend; global client store (likely unnecessary if server state is handled by the data layer).
