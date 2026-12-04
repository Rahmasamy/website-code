---
title: "ADR-0012: Launch scope (all of Egypt, admin, favorites) and frontend consolidation"
owner: DAFA Engineering
status: approved
last_verified: 2026-12-04
tags: [adr, scope, frontend, shipping]
related: [0003-delivery-zones-manual-fulfillment.md, 0009-preserve-existing-frontend-structure.md, ../product/product-requirements.md, ../frontend/existing-folder-structure.md]
---

# ADR-0012: Launch scope (all of Egypt, admin, favorites) and frontend consolidation

- **Status:** Accepted (2026-12-04)
- **Deciders:** Project owner
- **Amends:** ADR-0003 (launch areas only; the zone model is unchanged)

## Decisions

1. **Delivery covers all of Egypt** from launch, not a subset of cities. ADR-0003's admin-managed delivery zones remain the mechanism: zones are defined per governorate (or groups of governorates/areas) with their own fee and estimated days.
2. **The admin frontend is in the first release**, inside the existing `(dashboard)` route group, consuming `/api/admin/*` endpoints protected by the backend `admin` role.
3. **Favorites are kept.** They become a backend feature owned by Customer Profiles (`favorites` table, `/api/favorites` endpoints) for signed-in customers; guest behavior is defined in the favorites spec.
4. **Frontend consolidation** (approved cleanup):
   - One canonical box URL `/shop/[id]`; `/boxes/:id` permanently redirects.
   - One set of auth pages in `(auth)`; the `(root)/auth/*` copies were removed and permanently redirect (`/auth/login` → `/login`, `/auth/signup` → `/register`, `/auth/forget-pass` → `/forgot-password`, `/auth/otp-verify` → `/verify-otp`, `/auth/new-pass` → `/reset-password`, `/auth/success-pass` → `/login`). Auth forms no longer switch between two route sets.
   - Unused duplicate/placeholder components removed (all of `components/ui/common/`, duplicate button, badge, login-button, logo, card, layout and Navbar placeholders).
   - `middleware.ts` renamed to `proxy.ts` (Next 16 convention).
   - Fonts loaded with `next/font/google` instead of a Google Fonts `<link>` (self-hosted, defines the `--font-noto-arabic`/`--font-dm-sans` variables already used by the styles).

## Consequences

- Checkout must list every governorate through delivery zones; zone data, not frontend copy, decides fees and estimates. The storefront text "التوصيل متاح لجميع المحافظات" is now accurate, but must come from content/zone data when integrated.
- Admin screens need specs for catalog, boxes, inventory, orders, zones and content; the backend admin endpoints in the system design become first-release scope.
- New backend work: favorites table and endpoints (system design §3/§4).
- Still pending (not decided here): ESLint configuration, data-fetching library, form/validation libraries, i18n.
