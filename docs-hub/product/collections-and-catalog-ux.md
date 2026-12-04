---
title: Collections and catalog UX
owner: DAFA Frontend
status: draft
last_verified: 2026-12-04
tags: [product, catalog, ux]
related: [catalog-taxonomy.md, age-stage-filtering.md, gift-box-experience.md, ../architecture/api-design.md]
---

# Collections and catalog UX

Collections and candidate products are defined in [catalog-taxonomy.md](catalog-taxonomy.md) (The First Days, The Daily Ritual, The Mom Edit, The Little Foodie, The Little Memories, Complementary). They are candidates, not confirmed inventory; the frontend never hardcodes products.

## Browsing

- Entry points: homepage featured collections, `/shop` listing, occasions page, navigation.
- Collection pages: hero image and short description from data, then the product/box grid with filters.
- Grid: 2 columns on mobile, 3–4 on desktop; consistent card ratio; card shows image, Arabic name, price from data, availability, and age stages when relevant.

## Listing behavior

| Element | Behavior |
|---|---|
| Filters | Age stage (multi), collection, category, brand, price range, occasion, availability, personalization; only those the API supports. Spec: [age-stage-filtering.md](age-stage-filtering.md) |
| Sort | Recommended, newest, price ↑/↓ → backend `sortBy`/`sortOrder` |
| Pagination | "Load more" with cursor; announce new results; keep scroll position |
| URL | Filters, sort and cursor in the query string |
| Empty | Explain which filters removed everything; "clear filters" (`ShopEmptyState`) |
| Errors | Friendly retry state; never a blank grid |

## Product detail

Image gallery with real product photos; Arabic and English names; price and availability from the API; variant selection (size/color, per SKU, ADR-0004); materials, dimensions, care, manufacturer age guidance and warnings (structured, unknown shown as "غير محدد"); collections and boxes that include the product.

## Current implementation

`src/modules/ShopBoxes` lists boxes from mock data with local filter state; `src/modules/SingleBox` shows box details. There is no individual product page yet. Integration waits for the catalog API (system design §3).
