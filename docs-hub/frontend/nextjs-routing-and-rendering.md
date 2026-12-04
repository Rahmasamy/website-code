---
title: Next.js routing and rendering
owner: DAFA Frontend
status: draft
last_verified: 2026-12-04
tags: [frontend, nextjs, rendering]
related: [existing-folder-structure.md, data-fetching-and-api-integration.md, seo.md, performance.md, ../adr/0010-nextjs-rendering-conventions.md, ../adr/0012-launch-scope-and-frontend-cleanup.md]
---

# Next.js routing and rendering

Next.js 16.4.6, App Router only. Conventions: [ADR-0010](../adr/0010-nextjs-rendering-conventions.md); skill `nextjs-project-conventions`.

## Routes (from `npm run build`, 2026-12-04)

| Group | Routes | Layout | Rendering |
|---|---|---|---|
| `(root)` | `/`, `/about`, `/contact-us`, `/occasions`, `/shop`, `/cart`, `/checkout`, `/order-success`, `/profile`, `/favorites` | NavBar + `<main>` + Footer | Static (`○`) |
| `(root)` | `/shop/[id]` | same | SSG (`●`) via `generateStaticParams` over `ALL_BOXES` mock ids |
| `(auth)` | `/login`, `/register`, `/forgot-password`, `/reset-password`, `/verify-otp` | standalone `AuthSplitLayout` with its own top bar | Static |
| `(dashboard)` | `/dashboard` | pass-through | Static placeholder (admin is in first-release scope) |
| — | `/auth/google/callback` | root | Static |

**Redirects** (`next.config.ts`, permanent): `/boxes/:id` → `/shop/:id`; `/auth/login` → `/login`; `/auth/signup` → `/register`; `/auth/forget-pass` → `/forgot-password`; `/auth/otp-verify` → `/verify-otp`; `/auth/new-pass` → `/reset-password`; `/auth/success-pass` → `/login`. Covered by `e2e/storefront.spec.ts`.

**Proxy:** `proxy.ts` (Next 16 rename of `middleware.ts`) exports `proxy` with an empty matcher, so it runs on no routes. Use it for UX redirects (e.g. signed-out users away from `/profile`, `/checkout`, `/dashboard`); the backend still authorizes every request.

Not present yet: `loading.tsx`, `error.tsx`, `not-found.tsx`, `global-error.tsx`, route handlers, server actions, `sitemap.ts`, `robots.ts`.

## Fonts

`src/app/layout.tsx` loads Noto Sans Arabic and DM Sans with `next/font/google` (self-hosted at build time, `display: swap`) and exposes `--font-noto-arabic` and `--font-dm-sans` on `<html>`; Tailwind `font-arabic`/`font-sans`, `globals.css` and `designSystem.ts` use these variables.

## Server and client components

- Default: Server Components. Today pages are server files that render client page modules (`ShopBoxesPage`, `SingleBoxPage`, `CartPage`, `CheckoutPage`, `ProfilePage`, `FavoritesPage`, `Navbar`, `Footer`, auth forms, some home sections).
- With real data: load on the server in the page, render content on the server, keep `"use client"` on interactive leaves. Skill `server-client-component-boundaries`.

## Dynamic routes

`params` is a Promise: `const { id } = await params;`. Unknown ids currently fall back to `essential-box`; with real data, call `notFound()`.

## Caching and revalidation (planned)

Public catalog pages: static/ISR with on-publish revalidation (system design, bottleneck #1). User-specific pages (cart, checkout, profile, orders, favorites, dashboard): dynamic, never cached across users. Exact Next 16 APIs are chosen in the integration spec using `node_modules/next/dist/docs/`.
