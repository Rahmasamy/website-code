---
name: review-performance
description: Evidence-based performance review of DAFA frontend pages - rendering mode, client JavaScript, images, fonts, data-fetching waterfalls and layout shift - against the NFR targets. User-invoked as /review-performance [route or spec].
disable-model-invocation: true
argument-hint: "[route, e.g. /shop/essential-box]"
---

# /review-performance

**Purpose and scope:** measure and report; recommend fixes. **May edit:** nothing unless the user asks for fixes afterwards. **Must not:** optimize based on guesses or add dependencies.

**Input:** `$ARGUMENTS`: route(s) or spec. Default: routes touched by current changes.

**Read first:** `docs-hub/frontend/performance.md`, `docs-hub/frontend/image-guidelines.md`, `docs-hub/architecture/nfrs.md` (NFR-PERF-01..03: LCP < 2.5 s, INP < 200 ms, CLS < 0.1 at p75 mobile), skill `frontend-performance-review`.

**Steps:**
1. Run `npm run build` in `frontend/` and record each route's rendering mode (static `○`, SSG `●`, dynamic `ƒ`) and any warnings.
2. Inspect the route's component tree: `"use client"` scope (whole pages are client today), raw `<img>` vs `next/image`, image sizes in `public/images`, font loading (`next/font` in `src/app/layout.tsx`), data-fetching waterfalls, layout-shift risks (images without dimensions).
3. If a browser is available, measure with Lighthouse (mobile) on `npm run start`; otherwise state that numbers are not measured.
4. Rank findings by measured or clearly evidenced impact.

**Output:** route table (mode, client components, images, issues), measurements or "not measured", ranked recommendations with expected impact and effort.
