---
name: pricing-and-money
description: Money representation, rounding, totals, discounts and price snapshots for DAFA (EGP). Use whenever code stores, computes, displays or validates prices, totals, discounts, delivery fees or coupons.
---

# Pricing and money (DAFA)

## Representation

- Store money as `BIGINT` **minor units** (piastres; 1 EGP = 100) with `currency CHAR(3)` (`EGP`). Column names end in `_minor` (e.g. `price_minor`, `total_minor`).
- In TypeScript, money is an integer `number` of minor units (safe far beyond realistic totals). Never use floats for arithmetic, never `DECIMAL` strings in calculations, never `toFixed` for rounding money.
- Percent discounts: compute in integers and round explicitly (document the rule, e.g. half-up per line) in one shared function in the Pricing module.
- Format for display only at the edge (frontend `Intl.NumberFormat("ar-EG", {style: "currency", currency: "EGP"})`).

## Rules

1. The backend computes every price and total from current data. Client-submitted prices or totals are ignored (or used only to detect a changed price and ask the customer to confirm).
2. Checkout re-prices the cart at placement time inside the order transaction.
3. Orders snapshot unit price, quantity, line discounts, order discounts, delivery fee and totals; later price changes never alter them.
4. Discount stacking and box pricing model are open decisions (D5); coupons are a decision too. Do not hardcode a policy.
5. Tax/VAT display is decision D16.
6. Never hardcode prices in code or UI copy; the EGP 5,000-8,000 box range is a planning reference only.
7. Cost price and margins are admin-only fields, never in public API responses.

## Tests to require

Rounding edge cases, discount never makes a total negative, totals equal sum of lines, snapshot immutability, client-tampered price ignored.
