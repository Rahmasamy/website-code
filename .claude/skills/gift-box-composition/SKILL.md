---
name: gift-box-composition
description: Rules for DAFA curated gift boxes and Build Your Own Box - components, quantities, options, age compatibility, personalization, availability and order snapshots. Use when designing, implementing or reviewing gift-box features.
---

# Gift box composition (DAFA)

Reference: `docs-hub/product/gift-box-strategy.md`. Gift Boxes is a **planned** module depending on Catalog, Inventory and Pricing.

## Rules

1. A box has components (product/variant + quantity) and optional choice groups only if enabled (e.g. "choose 1 of 3 colors").
2. Only products with `can_include_in_boxes = true` and status `published` may be components of a published box.
3. **Age compatibility**: the box's stages are the intersection of its components' suitable stages. Reject a component that makes the intersection empty for the box's declared stages.
4. **Availability**: a box is available only if every required component is available in the needed quantity (exact model: decision D4). A component cannot be deleted/archived while a published box uses it without an explicit admin decision.
5. **Price**: fixed box price vs computed from components is decision D5. Whatever the model, the backend computes it in minor units.
6. **Personalization**: whitelist characters (Arabic/Latin letters, digits, basic punctuation), enforce max lengths per field (baby name, gift message), trim whitespace; store verbatim in the order snapshot; never log it.
7. **Snapshot at order time**: box id + title, each component's name (ar/en), SKU, variant, quantity, unit price/allocations, selected options, personalization, packaging choice.
8. **Build Your Own Box** (decision D11): eligible products, min/max item count, age compatibility, pricing, reservation and unavailable-item behavior must be specified before building. Never allow an age-inappropriate or unavailable item.

## Tests to require

Empty age intersection rejected; unavailable component makes box unavailable; snapshot unchanged after component edits; personalization validation; concurrent orders of the last box do not oversell components.
