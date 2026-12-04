---
title: Storefront requirements (frontend)
owner: DAFA Frontend
status: draft
last_verified: 2026-12-04
tags: [product, requirements, frontend]
related: [product-requirements.md, collections-and-catalog-ux.md, gift-box-experience.md, ../frontend/frontend-overview.md, ../architecture/system-design.md, ../adr/0012-launch-scope-and-frontend-cleanup.md]
---

# Storefront requirements (frontend view)

The capability list and decisions log live in [product-requirements.md](product-requirements.md); this doc maps each capability to frontend screens and their current state. Launch scope: [ADR-0012](../adr/0012-launch-scope-and-frontend-cleanup.md) (all of Egypt, admin frontend, favorites).

| Area | Capability | Existing screen / code | State | Depends on |
|---|---|---|---|---|
| Storefront | Homepage, featured collections | `/` → `src/layout/Home/Home.tsx` | Static UI | Content + catalog APIs |
| | Collection and category browsing | `/occasions`, `/shop` | Static UI | `GET /api/collections`, `/categories` |
| | Product listing, search, sort, filters, pagination | `/shop` → `ShopBoxesPage` | Mock data, local filters | `GET /api/products`, `/boxes` |
| | Product details | — (boxes only today) | Not built | `GET /api/products/:slug` |
| | Age-stage and brand browsing | Filters sidebar | Mock | `GET /api/age-stages`, `/brands` |
| | Navigation and footer | `Navbar`, `Footer` | Built (static) | — |
| Gift boxes | Listing and details, included items, stages | `/shop/[id]` → `SingleBoxPage` | Mock data | `GET /api/boxes/:slug` |
| | Personalization (name, message, card) | `SingleBoxPage` gift card + message | UI only | Cart API |
| | Custom box builder | — | **Phase 2** (ADR-0008) | — |
| Shopping | Cart display and editing | `/cart` → `CartPage` | Static UI | Cart API (guest cookie, ADR-0006) |
| | Checkout: Egyptian address (any governorate), delivery zone and fee | `/checkout` → `CheckoutPage` | Static UI | `/api/checkout/quote`, `/api/orders`, `/api/delivery-zones` |
| | Order confirmation | `/order-success` | Static UI | `GET /api/orders/:orderNumber` |
| | Order history and tracking | `/profile` (partial) | Static UI | `GET /api/orders`, `/orders/track/:token` |
| Account | Register, login, OTP, reset password | `(auth)`: `/login`, `/register`, `/forgot-password`, `/verify-otp`, `/reset-password` | UI only | `/api/auth/*` (built) |
| | Profile, saved addresses | `/profile` → `ProfilePage` | UI only | `/api/user/me`, `/api/customer/addresses` (built) |
| | Favorites | `/favorites` → `FavoritesPage` | Local state only; **kept** | `/api/favorites` (planned) |
| Admin | Catalog, boxes, inventory, orders, delivery zones, content | `(dashboard)/dashboard` placeholder | **First-release scope**, not built | `/api/admin/*` (planned) |

Payment is cash on delivery at launch (ADR-0002); the checkout UI must not show card payment until phase 2. Delivery covers all of Egypt through admin-managed zones (ADR-0003, ADR-0012).

## Open questions for the frontend

1. Guest favorites: hidden until sign-in, or kept in memory and merged on login? (favorites spec)
2. Admin information architecture and which admin screens ship first (admin spec).
