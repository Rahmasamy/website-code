---
title: SEO (frontend)
owner: DAFA Frontend
status: draft
last_verified: 2026-12-04
tags: [frontend, seo]
related: [nextjs-routing-and-rendering.md, image-guidelines.md, ../product/brand-guide.md]
---

# SEO

Skill: `seo-for-commerce-pages`.

## Current state

- Root metadata (`src/app/layout.tsx`): title "دفا | DAFA — كل اللي محتاجاه الأم والبيبي في بوكس واحد", description containing the unverified claim "قطن 100% طبيعي". Must be corrected (brand guide claims audit).
- 21 route files export `metadata` or `generateMetadata`; box pages use the mock box title and subtitle.
- Missing: `metadataBase`, canonical URLs, Open Graph/Twitter images, `sitemap.ts`, `robots.ts`, structured data.
- Box details have one canonical URL, `/shop/[id]`; `/boxes/:id` permanently redirects (ADR-0012).

## Conventions

| Item | Rule |
|---|---|
| Titles | `<page> \| دفا DAFA`, unique, Arabic |
| Descriptions | From verified facts only |
| Canonical | One per product/box/collection; filtered/sorted listings canonical to the base listing or `noindex, follow` |
| Open Graph | Real product image + name; site default image for static pages |
| Structured data | `Product`, `BreadcrumbList`, `Organization` only from real API data; never fake ratings, reviews, prices or availability |
| Sitemap / robots | Generated from published catalog once the API exists; exclude auth, cart, checkout, profile, favorites, order-success, dashboard |
| Language | `lang="ar"`; `hreflang` only when an English UI exists |

## Pending decisions

Production domain for `metadataBase`.
