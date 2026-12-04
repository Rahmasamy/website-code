---
title: Age-stage filtering (storefront)
owner: DAFA Frontend
status: draft
last_verified: 2026-12-04
tags: [product, catalog, ux, safety]
related: [age-stage-guidelines.md, collections-and-catalog-ux.md, ../architecture/api-design.md]
---

# Age-stage filtering

Safety rules and the stage table live in [age-stage-guidelines.md](age-stage-guidelines.md). This doc defines the storefront behavior.

| Stage | Range |
|---|---|
| Newborn | 0–3 months |
| Early Infancy | 3–6 months |
| Weaning Stage | 6–9 months |
| Growing Baby | 9–12 months |
| Little Explorer | 12–18 months |
| Toddler | 18–24 months |

## Behavior

1. **Multi-select**: a customer can pick several stages; a product appears if it matches any selected stage. A product can belong to several stages.
2. **Labels**: Arabic name plus the month range always visible; the stage list comes from `GET /api/age-stages`, not hardcoded labels.
3. **Mobile**: filters open in a full-height sheet with the result count, "apply" and "clear"; **desktop**: sidebar (existing `ShopFiltersSidebar`).
4. **URL state**: `?ageStage=newborn&ageStage=early-infancy` (exact parameter shape follows the catalog API spec); shareable and back-button safe. Today filters are local `useState` on mock data.
5. **Empty state**: explain that no products match the selected stages and offer to clear or widen them.
6. **Product page**: show the manufacturer's age guidance and warnings from data; the stage tag never overrides them.
7. **Feeding products**: copy says the product suits babies "when they show readiness", never that age alone determines readiness.
8. **No claims**: no "developmentally appropriate", "boosts development" or safety promises derived from a stage.

Do not implement the filters until the catalog API contract and product data shape are agreed (`/frontend-system-design` topic "product listing and filtering").
