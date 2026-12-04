---
title: Frontend overview
owner: DAFA Frontend
status: draft
last_verified: 2026-12-04
tags: [frontend, overview]
related: [existing-folder-structure.md, nextjs-routing-and-rendering.md, component-and-design-system.md, data-fetching-and-api-integration.md, ../quality/frontend-quality-gates.md, ../backend/backend-overview.md]
---

# Frontend overview

Mirror of [backend-overview.md](../backend/backend-overview.md). Instructions for agents: [`frontend/CLAUDE.md`](../../frontend/CLAUDE.md).

## Stack (verified in `frontend/package.json` and `node_modules`)

| Concern | Choice | Notes |
|---|---|---|
| Framework | Next.js 16.4.6, **App Router only** | Version-matched docs in `node_modules/next/dist/docs/` |
| UI runtime | React 19.3.1 | |
| Language | TypeScript 7.0.2, `strict` | `npm run typecheck` |
| Styling | Tailwind CSS 3.4.19 + PostCSS/autoprefixer; CSS variables in `src/app/globals.css` | No component library |
| Icons | Hand-written SVG components in `src/shared/components/icons/Icons.tsx` | No icon library |
| Fonts | Noto Sans Arabic + DM Sans via `next/font/google` (self-hosted) | Variables `--font-noto-arabic`, `--font-dm-sans` |
| Data fetching / state / forms / validation | **None installed** | Local `useState`; mock data |
| i18n | None; Arabic only, RTL | |
| Tests | Vitest 5 + Testing Library + jsdom; Playwright 1.65 | Installed 2026-12-04 (ADR-0011) |
| Lint / format | ESLint not installed, empty config; no Prettier | Decision pending |
| Package manager | npm | `package-lock.json` |

## Architecture in one paragraph

Routes in `src/app` (route groups `(root)` storefront, `(auth)` standalone auth, `(dashboard)` admin area, placeholder today) render feature components from `src/modules/<Feature>`, which use shared components from `src/shared/components/common`. Pages are static today (mock data); `shop/[id]` is pre-rendered with `generateStaticParams`. Most interactive page modules are client components. There is no backend integration yet; the contract is defined in [api-design.md](../architecture/api-design.md). Details: [existing-folder-structure.md](existing-folder-structure.md), [nextjs-routing-and-rendering.md](nextjs-routing-and-rendering.md).

## Feature areas mapped to the code

| Product area | Existing code | State |
|---|---|---|
| Homepage | `src/layout/Home/Home.tsx` composing `src/modules/{Hero,Occasions,SpecialBoxes,Budget,WhyBrand,HowToOrder,CustomMessage,Testmonials,Instagram,FAQ}` | Static |
| Listing and filters | `src/modules/ShopBoxes` (`ShopFiltersSidebar`, `ShopEmptyState`, `types/shop.types.ts`) | Mock data, filters in `useState` |
| Box detail | `src/modules/SingleBox` (`/shop/[id]`; `/boxes/:id` redirects) | Mock data |
| Cart, checkout, confirmation | `src/modules/{Cart,Checkout,OrderSuccess}` | Static UI |
| Account | `src/modules/{Profile,Favorites,auth}`, `src/layout/profile/ProfileLayout.tsx` | UI only; auth services are placeholders |
| Navigation | `src/modules/{Navbar,Footer}` via `src/layout/{NavBar,Footer}` wrappers | Client components |
| Admin | `src/app/(dashboard)` placeholder | **First-release scope** (ADR-0012); not built |

## Workflow (frontend track)

`/frontend-system-design` → `/develop-frontend` → `/write-frontend-tests` → `/manual-frontend-qa` → `/review-frontend` (+ `/review-accessibility`, `/review-performance`) → `/update-frontend-docs`. Agents: `flow-frontend-architect`, `flow-ui-implementer`, `flow-nextjs-engineer`, `flow-typescript-reviewer`, `flow-accessibility-reviewer`, `flow-frontend-test-author`, `flow-frontend-qa`, `flow-frontend-code-reviewer`, `flow-brand-ux-reviewer`, `flow-catalog-experience-reviewer`, `flow-frontend-docs-updater`.

## Known issues (recorded, not yet fixed)

Tailwind classes that do not exist in v3 (`shadow-xs` ×27, `h-18`, `animate-in`), ~50 arbitrary hex colors, physical-direction utilities, no reduced-motion handling, raw `<img>` everywhere, unverified claims and placeholder prices, fake default rating in `ProductCard`. Each is addressed when its area is touched or through a frontend decision.
