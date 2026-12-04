---
title: Image guidelines
owner: DAFA Frontend
status: draft
last_verified: 2026-12-04
tags: [frontend, images]
related: [performance.md, seo.md, ../adr/0007-hosting-and-media-storage.md, ../product/brand-guide.md]
---

# Image guidelines

Skill: `product-image-handling`. Storage decision: [ADR-0007](../adr/0007-hosting-and-media-storage.md) (S3-compatible object storage + CDN).

## Current state

- Brand photography in `frontend/public/images/` (hero box, ribbon packaging, flat lay, mom pamper box, stacked boxes, auth visuals).
- Rendered with raw `<img>` in 12 files; `next/image` unused; no `images.remotePatterns` in `next.config.ts`.
- Mock box data references these local images; they are illustrative, not verified product photos of specific products.

## Rules

| Rule | Detail |
|---|---|
| Component | `next/image` for product and content images in new or touched code |
| Layout stability | Explicit `width`/`height`, or `fill` in a container with a fixed aspect ratio |
| Responsive | `sizes` matching the grid; `priority` only for the page's LCP image |
| Alt text | Product: `alt_ar` from data; decorative: `alt=""`; never state unverified facts in alt text |
| Accuracy | Associate images with products only when verified; label illustrative imagery as such in data |
| Cropping | `object-cover` keeping the product visible at 360 px |
| Source | Today `public/images`; with the API, CDN URLs from responses (requires `remotePatterns`, a config change needing approval) |
| Brand | No misleading use of the logo or product photos |
