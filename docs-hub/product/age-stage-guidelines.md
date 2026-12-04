---
title: Age-stage guidelines
owner: DAFA Engineering
status: draft
last_verified: 2026-12-03
tags: [product, safety]
related: [catalog-taxonomy.md, gift-box-strategy.md]
---

# Age-stage guidelines

## Commercial age filters

| Stage | Age range |
|---|---|
| Newborn | 0 to 3 months |
| Early Infancy | 3 to 6 months |
| Weaning Stage | 6 to 9 months |
| Growing Baby | 9 to 12 months |
| Little Explorer | 12 to 18 months |
| Toddler | 18 to 24 months |

These are **merchandising filters, not medical or developmental guarantees**. Implement stages as data (a reference list), not as hardcoded labels scattered through the code.

## Rules

1. A product may be suitable for multiple stages; suitability derives from the product's manufacturer minimum/maximum age, not from marketing preference.
2. The manufacturer's age guidance and warnings always win over our stage tags. Age filters never override product-specific safety restrictions.
3. Feeding readiness is not determined by age alone. Feeding and weaning copy says "when your baby is ready" and avoids promising a start age.
4. Toys are checked for small parts, choking hazards, material safety and manufacturer age ratings before publishing.
5. Never market loose blankets, pillows, plush toys or other soft objects as safe infant sleep products, and never show them in an infant sleep context.
6. Boxes inherit the strictest constraints of their components: a box's stages are the intersection of its components' suitable stages.
7. Customers can never add an age-inappropriate item to a box targeted at a stage it does not fit.

## Review

Every product and box goes through the `baby-product-safety-review` skill (agent `flow-product-catalog-reviewer`) before publishing.
