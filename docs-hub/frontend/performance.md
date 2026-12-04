---
title: Performance (frontend)
owner: DAFA Frontend
status: draft
last_verified: 2026-12-04
tags: [frontend, performance]
related: [image-guidelines.md, nextjs-routing-and-rendering.md, ../architecture/nfrs.md, ../architecture/slo-targets.md]
---

# Performance

Targets: LCP < 2.5 s, INP < 200 ms, CLS < 0.1 at p75 on mobile (NFR-PERF-01..03, SLO-08). Skill: `frontend-performance-review`; command `/review-performance`. Measure before optimizing.

## Evidence (2026-12-04, not yet measured with Lighthouse)

| Area | Finding | Likely impact |
|---|---|---|
| Rendering | Routes static/SSG today (good); page modules are client components, so their JS ships to every visitor | INP, bundle size |
| Images | Raw `<img>` in 12 files; no `next/image`; JPEGs served from `public/images` without responsive sizes | LCP, CLS, bandwidth |
| Fonts | Self-hosted with `next/font` (fixed 2026-12-04) | Resolved |
| Data | None yet; risk of client-side waterfalls when integrating | LCP |
| Monitoring | No RUM / Core Web Vitals monitoring configured | Cannot report SLO-08 |

## Practices

- Keep public pages static or revalidated; keep user pages dynamic.
- Minimize client components; split interactive leaves out of page modules when touching them.
- `next/image` with `sizes` and fixed aspect ratios; `priority` for the LCP image only.
- Dynamic imports only for heavy, below-the-fold, interaction-only code.
- Parallelize server fetches; avoid fetching the same data twice.

## Measuring

`npm run build && npm run start`, then Lighthouse (mobile) on `/`, `/shop`, `/shop/essential-box`. Record LCP element and metrics in the review report. RUM tooling is a pending decision (D19).
