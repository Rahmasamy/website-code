---
name: seo-for-commerce-pages
description: SEO rules for DAFA storefront pages - metadata and titles in Arabic, canonical URLs, Open Graph, product/collection metadata, accurate structured data only, sitemap/robots, and indexing of filtered or duplicate pages. Use when adding or changing pages, metadata or product/box pages.
---

# SEO for commerce pages

Reference: `docs-hub/frontend/seo.md`.

## Current state

- Root metadata in `src/app/layout.tsx` (title "دفا | DAFA — …", description). Its description contains "قطن 100% طبيعي" ("100% natural cotton"), an unverified claim to fix (brand guide claims audit).
- Pages export `metadata`; `shop/[id]` uses `generateMetadata` with the box title and subtitle.
- No `metadataBase`, canonical URLs, Open Graph images, `sitemap.ts` or `robots.ts` yet.
- Box details have one canonical URL `/shop/[id]`; `/boxes/:id` redirects permanently.

## Rules

1. Every indexable page has a unique Arabic `title` ("<page> | دفا DAFA") and description written from verified facts.
2. Set `metadataBase` once the production domain is known; give each product/box/collection page a canonical URL.
3. Open Graph/Twitter metadata with a real product image and the product name.
4. **Structured data** (`Product`, `BreadcrumbList`) only from real API data: price, currency, availability as the API reports them. **Never** add ratings, reviews or offers that do not exist.
5. Filtered/sorted listing URLs are `noindex, follow` (or canonical to the unfiltered listing); paginated pages self-canonical.
6. Add `sitemap.ts` and `robots.ts` when real catalog data exists; exclude auth, cart, checkout, profile, favorites, order-success and dashboard routes.
7. Use `lang="ar"` and RTL; mark English names with `lang="en"`.
