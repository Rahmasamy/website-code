---
name: catalog-and-age-filter-ux
description: UX rules for DAFA collection browsing, product listing, search/sort/pagination and the six age-stage filters - mobile and desktop filter patterns, URL state, empty states and safe wording. Use when building or reviewing listing, filter, collection or product detail pages.
---

# Catalog and age-filter UX

References: `docs-hub/product/collections-and-catalog-ux.md`, `docs-hub/product/age-stage-filtering.md`, `docs-hub/product/age-stage-guidelines.md`.

## Age stages (merchandising filters, not medical guarantees)

Newborn 0–3 m · Early Infancy 3–6 m · Weaning Stage 6–9 m · Growing Baby 9–12 m · Little Explorer 12–18 m · Toddler 18–24 m. A product can match several stages. Labels are Arabic-first with the age range always visible.

## Rules

- **Filters**: age stage (multi-select), collection, category, brand, price range, occasion, availability, personalization; show only filters the API supports. Desktop: sidebar (existing `src/modules/ShopBoxes/components/ShopFiltersSidebar.tsx`); mobile: a full-height sheet with "apply" and "clear", with the result count.
- **URL state**: filters, sort and cursor live in the query string so results are shareable and the back button works. Current `ShopBoxesPage` keeps filters in `useState` (mock data); moving to URL state is part of the listing integration spec. Do not implement filters before the API contract and product data shape exist.
- **Empty states** explain which filters removed all results and offer "clear filters" (existing `ShopEmptyState`).
- **Product detail**: show manufacturer age guidance, warnings, materials, dimensions and care from data; show "not specified" for unknown values; never derive safety claims from the stage.
- **Wording**: "suitable from 6 months per manufacturer"; feeding items say "when your baby is ready", never "for 6-month-olds".
- **Sort**: recommended, newest, price ascending/descending (mapped to backend `sortBy`/`sortOrder`); keep the selected value visible.
- **Pagination**: "load more" with cursor (backend is cursor-based); keep scroll position and announce loaded results to screen readers.
- Never show fake ratings or review counts (`ProductCard` currently defaults `rating = 5`; pass real data or hide the rating).
