---
name: product-image-handling
description: How DAFA frontend renders product, box and brand imagery - next/image, sizes and aspect ratios, alt text, storage (public/ now, object storage + CDN later), placeholders vs real photography. Use when adding or reviewing any image.
---

# Product image handling

Decisions: ADR-0007 (media in S3-compatible object storage behind a CDN). Reference: `docs-hub/frontend/image-guidelines.md`.

## Current state

- Images are static files in `frontend/public/images/` (e.g. `hero-box.jpg`, `luxury-ribbon-packaging.jpg`, `mom-pamper-box.jpg`, `auth-*.jpg`).
- 12 files render raw `<img>`; `next/image` is not used anywhere yet. `next.config.ts` has no `images.remotePatterns` (required before loading images from the CDN host; config change needs approval).

## Rules

1. Use `next/image` for new product and content images, with explicit `width`/`height` or `fill` inside a container with a fixed aspect ratio (`aspect-square`, `aspect-[4/5]`) to prevent layout shift.
2. Provide `sizes` for responsive images (e.g. `(min-width: 1024px) 25vw, 50vw` in a 4/2-column grid). Use `priority` only for the LCP image of a page (hero or main product image).
3. **Alt text**: product images use the product's alt text from data (`alt_ar`); decorative images `alt=""`. Never invent alt text that states materials, certifications or contents not in the data.
4. **Accuracy**: never associate an image with a product unless verified; mark illustrative photos as illustrative in data; never use the logo or a product photo misleadingly.
5. Crop with `object-cover` and a focal point that keeps the product visible; check at 360 px.
6. When the backend serves media, images come from CDN URLs in API responses; do not hardcode storage URLs in components.
7. Replace raw `<img>` with `next/image` when touching those components (performance and CLS), not in an unrelated mass change.
