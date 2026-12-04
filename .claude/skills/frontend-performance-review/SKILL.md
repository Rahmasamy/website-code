---
name: frontend-performance-review
description: How to assess and improve DAFA frontend performance with evidence - rendering modes from the build, client JavaScript scope, images, fonts, data waterfalls, layout shift - against the Core Web Vitals targets. Use when reviewing or optimizing frontend performance.
---

# Frontend performance review

Targets (NFR-PERF-01..03, `docs-hub/architecture/nfrs.md`): LCP < 2.5 s, INP < 200 ms, CLS < 0.1 at p75 on mobile. Reference: `docs-hub/frontend/performance.md`. **Measure or cite evidence before optimizing.**

## Where to look (known evidence)

1. **Rendering mode**: `npm run build` route table. Today most routes are static (`○`) and `shop/[id]` is SSG (`●`). Watch for routes turning dynamic (`ƒ`) after data integration.
2. **Client JavaScript**: whole page modules are client components (`ShopBoxesPage`, `SingleBoxPage`, `CartPage`, `CheckoutPage`, `Navbar`, `Footer`, …). When integrating data, keep content on the server and move interactivity to leaves.
3. **Images**: raw `<img>` in 12 files, no `next/image`; large JPEGs in `public/images`. Biggest likely LCP win on image-led pages.
4. **Fonts**: self-hosted with `next/font` (no external request). Keep it that way; never add font `<link>` tags.
5. **Data waterfalls** (after integration): parallelize independent server fetches; avoid client fetch after hydration for content that could be server-rendered.
6. **Layout shift**: images without dimensions, late-loading fonts, content injected above the fold.

## Method

- Build, then `npm run start` and run Lighthouse (mobile) on the affected route; record LCP/INP/CLS and the LCP element.
- If no browser is available, report evidence-based findings and say metrics were not measured.
- Recommend dynamic imports only for heavy, below-the-fold, interaction-only code.
- Do not add performance libraries without approval.
