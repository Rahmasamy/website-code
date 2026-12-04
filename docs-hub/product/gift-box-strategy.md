---
title: Gift box strategy
owner: DAFA Engineering
status: draft
last_verified: 2026-12-03
tags: [product, gift-boxes]
related: [catalog-taxonomy.md, age-stage-guidelines.md, ../architecture/data-model.md]
---

# Gift box strategy

DAFA sells individual products and curated gift boxes. Boxes are the hero product, positioned around EGP 5,000 to 8,000 (planning reference only).

## Curated boxes

A box definition supports:
- Title, slug, description (ar/en), images, category, occasion, intended age stages.
- Included products and quantities (components).
- Optional product choices, only if enabled for that box.
- Personalization options: baby's name, gift message, card, packaging.
- Price, availability and publication status.
- Relationships to component products (a component cannot be deleted while a published box uses it).

Box availability depends on its components (exact rule: decision D4). Box price model: decision D5.

## Personalization

- Validate allowed characters (Arabic and Latin letters, digits, basic punctuation) and maximum lengths; reject emoji or markup if packaging cannot print them (confirm with packaging supplier).
- Store the exact personalization text in the order snapshot.
- Gift messages and baby names are private customer data: never logged, visible only to the customer and fulfillment admins.
- Return/cancellation for personalized items requires an approved business/legal policy (decision D8).

## Order snapshots

An order preserves a snapshot of: box contents (each component's name, SKU, variant, quantity), selected options, personalization, unit prices, discounts and totals at purchase time. Later catalog edits never silently change existing orders.

## Build Your Own Box (proposed, decision D11)

If approved, the spec must define: eligible products, age compatibility (intersection rule), minimum and maximum item counts, pricing calculation, inventory reservation, unavailable-item behavior, personalization and packaging rules. Never allow an age-inappropriate or unavailable item in a custom box.

## Review

Box composition is checked with the `gift-box-composition` skill and the `flow-commerce-reviewer` / `flow-product-catalog-reviewer` agents.
