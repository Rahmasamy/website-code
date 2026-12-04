---
title: Brand guide
owner: DAFA Engineering
status: draft
last_verified: 2026-12-03
tags: [product, brand]
related: [product-vision.md, ../../frontend/CLAUDE.md]
---

# DAFA brand guide

**Name:** DAFA (Arabic: دفا, "warmth"). Use "DAFA" in Latin script and "دفا" in Arabic. (Earlier planning documents used the working name "Little Treasures"; it is retired.)

**Concept:** a premium online brand offering thoughtfully curated baby and mother essentials, beautifully packaged as ready-made gift boxes and individual products.

**Positioning:** premium, elegant, trustworthy, thoughtful, gift-worthy and practical. Luxury presentation never compromises product safety, usefulness or transparent product information.

## Principles

1. Premium presentation and packaging.
2. Carefully curated products, not random bundles.
3. Clear product details: materials, dimensions, age suitability, care instructions.
4. Authenticity and supplier traceability for branded products.
5. Safety and age suitability take priority over appearance.
6. Arabic first, with English product naming where useful.
7. Elegant, fast, mobile-friendly shopping.
8. Personalization and gift messaging as differentiators.

## Voice

Warm, reassuring, concise; Egyptian Arabic for marketing copy is in use on the current site. Never alarmist, never medical. Describe what a product is and does; let verified facts carry the premium feel.

## Visual identity: current state

The frontend already defines these tokens in `frontend/tailwind.config.js`. They are **in use but not yet confirmed as final brand tokens**.

| Token | Value | Use |
|---|---|---|
| cream | `#F7F3EE` | page background |
| sage / light / dark | `#B8C4B5` / `#E6EBE4` / `#5C6B59` | accents |
| rose / light | `#D9B6B1` / `#F3E6E3` | accents, selection |
| taupe / dark | `#8A6F63` / `#6F574C` | secondary, primary |
| primary / hover | `#6F574C` / `#5A443A` | buttons, links |
| charcoal | `#333333` | body text |
| muted | `#6B625C` | secondary text |
| border | `#E4DBD1` | dividers |
| error | `#D3412F` | errors |
| Fonts | Noto Sans Arabic (`font-arabic`), DM Sans (`font-sans`) | self-hosted with `next/font` in `src/app/layout.tsx` |

Photography in `frontend/public/images/` (hero box, ribbon packaging, flat lay, mom pamper box, stacked boxes).

## Pending brand inputs

- Logo files (none in the repository) and usage rules.
- Final approval of the palette and type scale above.
- Packaging and gift-card design references.
- Brand name rendering rules (logo lockups, Arabic/Latin pairing).

## Claims audit (must be resolved before launch)

The current frontend copy contains claims that are not backed by verified evidence and must be removed or substantiated:

| Claim | Where |
|---|---|
| "100% معتمد طبياً" ("100% medically approved") | `frontend/src/modules/Hero/Hero.tsx` |
| "100% طبيعي" ("100% natural") / cotton claims | `Hero.tsx`, `frontend/src/modules/Footer/Footer.tsx`, page metadata in `frontend/src/app/layout.tsx` |
| "organic" | `Hero.tsx` |
| Prices 500 to 2,000 / 899 / 999 EGP | `frontend/src/modules/Budget/BudgetSection.tsx`, `Hero.tsx`, `Checkout/CheckoutPage.tsx` (placeholders; planned premium boxes are ~EGP 5,000 to 8,000) |

See skill `brand-content-integrity`.
