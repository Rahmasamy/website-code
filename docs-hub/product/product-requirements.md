---
title: Product requirements
owner: DAFA Engineering
status: draft
last_verified: 2026-12-03
tags: [product, requirements]
related: [product-vision.md, catalog-taxonomy.md, gift-box-strategy.md, ../architecture/module-boundaries.md]
---

# Product requirements

Capability list with current status. Feature specs are written per feature with `/construct-spec` and approved before development.

Status legend: **Built** (backend implemented) · **UI only** (static frontend, no backend) · **Planned** (in scope, not built) · **Decision** (needs a business decision first).

## Storefront

| Capability | Status | Notes |
|---|---|---|
| Homepage, about, contact | UI only | Copy contains unverified claims (see brand guide) |
| Collection browsing | Planned | Collections in [catalog-taxonomy.md](catalog-taxonomy.md) |
| Product listing and details | Planned | Must show materials, dimensions, age guidance, warnings, care |
| Search, sorting, filters, pagination | Planned | Filters: age stage, collection, category, occasion, brand, price |
| Curated box details | UI only (`/shop/[id]`) | Backend planned |
| Box personalization (name, gift message, card, packaging) | Planned | Rules in [gift-box-strategy.md](gift-box-strategy.md) |
| Build Your Own Box | Decision | Proposed, not MVP until approved |
| Cart and cart persistence | UI only | Guest cart persistence is a decision |
| Checkout | UI only | Payment and shipping providers undecided |
| Customer profile | Built (backend) | `GET/PATCH /api/user/me` |
| Delivery addresses | Built (backend) | `/api/customer/addresses`; Egypt service areas undecided |
| Delivery fees and service areas | Decision | |
| Order placement, confirmation, history, tracking | Planned | Immutable snapshots, idempotent placement |
| Gift messages | Planned | Private data; never logged |
| Promotions / coupons | Decision | |
| FAQ, shipping, returns, privacy, terms pages | UI only (FAQ) / Planned | Policies need business/legal approval |

## Accounts and roles

| Role | Can | Status |
|---|---|---|
| Guest | Browse public products and boxes; temporary cart if supported | Planned |
| Customer | Manage own profile, addresses, cart, orders | Profile + addresses built |
| Administrator | Manage catalog, collections, boxes, orders, inventory, content | Role exists (`admin`); admin features planned |
| Catalog / Order manager | Separate roles only with a real operational need | Not planned |

Registration, login, password reset by email OTP and token refresh are built. Authorization is enforced by the backend.

## Non-functional requirements

- Mobile-first, Arabic RTL, accessible (WCAG AA as the target).
- Fast pages (optimized images, cached public reads).
- Security: rate-limited auth, httpOnly cookies, least-privilege roles, no sensitive data in logs.
- Data integrity: no overselling, order snapshots, integer money.

## Open decisions log

| # | Decision | Blocks | Status |
|---|---|---|---|
| D1 | Payment method at launch | Checkout, Payments | **Decided**: cash on delivery; card gateway in phase 2 ([ADR-0002](../adr/0002-cash-on-delivery-first.md)) |
| D2 | Shipping/delivery approach, fees, service areas | Checkout, Shipping | **Decided**: admin-managed delivery zones, manual courier handover ([ADR-0003](../adr/0003-delivery-zones-manual-fulfillment.md)) |
| D3 | Stock granularity | Inventory, Catalog | **Decided**: per variant/SKU ([ADR-0004](../adr/0004-sku-level-stock.md)) |
| D4 | Box stock model | Gift Boxes, Inventory | **Decided**: derived from component stock ([ADR-0005](../adr/0005-box-fixed-price-derived-stock.md)) |
| D5 | Box price model | Pricing | **Decided**: fixed admin-set price ([ADR-0005](../adr/0005-box-fixed-price-derived-stock.md)); discount stacking open with coupons |
| D6 | When stock is reserved/released | Inventory, Orders | **Decided** (phase 1): deducted at order placement, returned on cancel ([ADR-0002](../adr/0002-cash-on-delivery-first.md)); revisit with card payments |
| D7 | Order status lifecycle and cancellation rules | Orders | Open: proposal in [system-design.md](../architecture/system-design.md#4-initial-data-model) |
| D8 | Return/cancellation policy, including personalized items | Orders, legal pages | Open |
| D9 | Image storage | Catalog media | **Decided**: S3-compatible object storage + CDN ([ADR-0007](../adr/0007-hosting-and-media-storage.md)) |
| D10 | Guest checkout and guest cart persistence | Cart, Checkout | **Decided**: guest checkout with cookie cart and tracking link ([ADR-0006](../adr/0006-guest-checkout.md)) |
| D11 | Build Your Own Box in the first release | Gift Boxes | **Decided**: phase 2 ([ADR-0008](../adr/0008-bilingual-content-and-custom-box-later.md)) |
| D12 | `customers` profile table referencing `users` (from backend guidelines): which fields | Customer Profiles | Open |
| D13 | Bilingual content model | Catalog, Frontend | **Decided**: `*_ar`/`*_en` fields, Arabic UI first ([ADR-0008](../adr/0008-bilingual-content-and-custom-box-later.md)) |
| D14 | Frontend auth routes | Frontend | **Decided**: `(auth)` group only; legacy `/auth/*` URLs redirect ([ADR-0012](../adr/0012-launch-scope-and-frontend-cleanup.md)) |
| D15 | Deployment target and environments | Operations | **Decided**: VPS + Docker Compose + Cloudflare ([ADR-0007](../adr/0007-hosting-and-media-storage.md)); provider choices pending |
| D16 | Tax/VAT display rules | Pricing, Checkout | Open |
| D17 | Coupons / promotions and discount stacking | Pricing | Open |
| D18 | Auto-cancel window for unconfirmed COD orders | Orders, Inventory | Open (with D7) |
| D19 | CI/CD service, VPS provider, object storage provider, log/error tracking | Operations | Open (chosen at deploy time) |
| D20 | Delivery coverage at launch | Shipping, Checkout | **Decided**: all of Egypt via delivery zones ([ADR-0012](../adr/0012-launch-scope-and-frontend-cleanup.md)) |
| D21 | Admin frontend in the first release | Frontend, Admin APIs | **Decided**: yes, in `(dashboard)` ([ADR-0012](../adr/0012-launch-scope-and-frontend-cleanup.md)) |
| D22 | Favorites | Customer Profiles, Frontend | **Decided**: kept; backend `favorites` + `/api/favorites` ([ADR-0012](../adr/0012-launch-scope-and-frontend-cleanup.md)); guest behavior open |
| D23 | Frontend libraries: ESLint config, data fetching, forms/validation, i18n | Frontend | Open (`next/font` adopted, ADR-0012) |
| D24 | Refresh-token strategy and email verification | Identity & Access | **Decided**: rotating refresh tokens in PostgreSQL with reuse detection; email OTP verification before login; 15 min access, 7 days sliding, 30 days cap ([ADR-0013](../adr/0013-rotating-refresh-tokens.md)) |

**Capacity assumption (2026-12-03):** order volume unknown; size for launch (up to ~300 orders/month), design for 10x without a rewrite, survive 10 to 20x traffic spikes (Mother's Day, Ramadan/Eid, campaigns). See [system-design.md](../architecture/system-design.md#2-capacity-and-estimations).

Decisions are made through `/backend-system-design` (one question at a time) and recorded as ADRs.
