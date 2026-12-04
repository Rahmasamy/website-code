---
title: "ADR-0008: Bilingual content fields, Arabic UI first; Build Your Own Box in phase 2"
owner: DAFA Engineering
status: approved
last_verified: 2026-12-03
tags: [adr, localization, gift-boxes]
related: [../architecture/system-design.md, 0005-box-fixed-price-derived-stock.md]
---

# ADR-0008: Bilingual content fields, Arabic UI first; Build Your Own Box in phase 2

- **Status:** Accepted (2026-12-03) · decides D13 and D11
- **Deciders:** Project owner

## Decision

- **Content language (D13):** customer-facing catalog and content text has paired columns `*_ar` (required for published items) and `*_en` (optional): names, short/full descriptions, alt text, FAQ, pages, zone names. The storefront UI launches in Arabic (RTL); an English UI can be added later without schema changes. Slugs are Latin, generated from the English name or transliteration.
- **Build Your Own Box (D11):** not in the first release. Launch with curated boxes only. The cart item model (`item_type`) and order snapshots already allow a future `custom_box` type.

## Consequences

- Search must index Arabic and English names (see system design: trigram indexes).
- Admin forms show both languages; publishing validates the Arabic fields.
- Phase 2 custom boxes need their own spec (eligible products, min/max items, pricing, age intersection).
