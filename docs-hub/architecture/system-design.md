---
title: System design
owner: DAFA Engineering
status: draft
last_verified: 2026-12-03
tags: [architecture, system-design, capacity, api, data-model, devops]
related: [system-overview.md, module-boundaries.md, data-model.md, api-design.md, ../product/product-requirements.md, ../adr/0001-modular-monolith.md]
---

# DAFA system design

The first full system design for DAFA. It covers: 1) requirements, 2) capacity estimates, 3) API URLs (bodies come later in feature specs), 4) the initial data model, 5) the high-level architecture, and 6) expected bottlenecks with the DevOps and software fixes for each.

Decisions behind this design: [ADR-0001](../adr/0001-modular-monolith.md) modular monolith · [ADR-0002](../adr/0002-cash-on-delivery-first.md) COD first · [ADR-0003](../adr/0003-delivery-zones-manual-fulfillment.md) delivery zones · [ADR-0004](../adr/0004-sku-level-stock.md) SKU stock · [ADR-0005](../adr/0005-box-fixed-price-derived-stock.md) box price/stock · [ADR-0006](../adr/0006-guest-checkout.md) guest checkout · [ADR-0007](../adr/0007-hosting-and-media-storage.md) hosting and media · [ADR-0008](../adr/0008-bilingual-content-and-custom-box-later.md) languages, custom box later.

---

## 1. Requirements

### 1.1 Functional requirements (first release)

**Storefront (guest and customer)**
- Browse the homepage, collections, occasions and age stages.
- List products and curated boxes with search, filters (age stage, collection, category, occasion, brand, price), sorting and pagination.
- View product details with verified materials, dimensions, age guidance, safety warnings and care; view box details with components.
- Cart for guests (cookie) and customers (account), with products and boxes; personalization on boxes (baby name, gift message, card, packaging option).
- Checkout with delivery zone and address, pay by **cash on delivery**, price and stock re-validated by the server.
- Order confirmation, order history (customers) and order tracking by link (guests).
- Account: register, login, logout, password reset, profile, saved addresses (built except logout).
- Content pages: FAQ, shipping, returns, privacy, terms, contact.

**Admin**
- Catalog: products, variants (SKU), images, categories, brands; draft → published → archived, with publish validation of safety-critical fields.
- Collections, occasions and curated gift boxes (components, personalization options, price).
- Inventory: stock per SKU, manual adjustments with reason, low-stock view, boxes affected by low stock.
- Orders: list/filter, confirm by phone, move through statuses, cancel (stock returned), mark paid.
- Delivery zones and fees; content pages and FAQ.
- Audit log of admin actions, stock adjustments and order transitions.

**Phase 2 (designed for, not built):** card gateway and refunds, courier API, Build Your Own Box, coupons/promotions, English UI, linking guest orders to accounts.

### 1.2 Non-functional requirements

Summary below. The full, measurable list (metric, launch and 10x targets, verification, status) is in [nfrs.md](nfrs.md), and reliability/latency objectives with error budgets and alerts are in [slo-targets.md](slo-targets.md).

| Area | Requirement |
|---|---|
| Performance | Storefront pages LCP < 2.5 s on 4G mobile; cached catalog API p95 < 200 ms; checkout API p95 < 800 ms |
| Availability | 99.5% monthly at launch (single VPS), with recovery from backup in < 4 h (RTO) and data loss < 24 h (RPO); tighten after launch |
| Spikes | Survive 10 to 20x normal traffic for several hours (Mother's Day 21 March, Ramadan/Eid, campaigns) without overselling |
| Consistency | No overselling; order snapshots immutable; totals computed on the server; idempotent order placement |
| Security | Backend-enforced authorization; rate limits on auth, order placement and tracking; OWASP Top 10 basics; no secrets in git |
| Privacy | Minimal personal data; no personal data in logs; masked data on guest tracking pages |
| Localization | Arabic RTL UI; Arabic + English content fields |
| Accessibility | WCAG 2.1 AA target |
| Observability | Structured JSON logs with correlation IDs, health endpoint, uptime monitoring, error alerts |
| Maintainability | Modular monolith boundaries, tests for every business rule, docs updated with every change |

### 1.3 Still-open decisions affecting the design

D7 order status lifecycle (proposed below, needs approval), D8 returns/cancellation policy, D12 `customers` profile table, D16 VAT display, coupons/promotions. See the decisions log in [product-requirements.md](../product/product-requirements.md).

---

## 2. Capacity and estimations

**Assumption (owner said volume is unknown):** size for launch, **design for 10x growth without a rewrite, and survive 20x spikes**. Industry-typical ratios are used and must be replaced with real analytics after launch.

| Input | Launch | Design target (10x) | Basis |
|---|---|---|---|
| Orders / month | 300 (~10/day) | 3,000 (~100/day) | assumption |
| Conversion rate | 1.5% | 1.5% | typical e-commerce |
| Sessions / month | 20,000 | 200,000 | orders ÷ conversion |
| Page views / month | 100,000 | 1,000,000 | ~5 pages per session |
| API calls / month | 400,000 | 4,000,000 | ~4 API calls per page view |

### Throughput

| Metric | Launch | 10x target | 20x spike on 10x (worst case) |
|---|---|---|---|
| Average API requests/s | 0.15 | 1.5 | — |
| Evening peak (3x average) | 0.5 | 5 | — |
| Spike (20x average, for hours) | 3 | 30 | ~100 req/s bursts at campaign start |
| Orders/hour at peak | ~5 | ~40 | ~200 (≈ 0.06 writes/s) |

**Reading:** writes are tiny; the load is **read-heavy** (≈ 99% reads). One VPS (4 vCPU, 8 GB RAM) handles the 10x target comfortably when public pages are cached at the CDN. The risk in spikes is **many buyers on the same few SKUs** (lock contention), not raw throughput.

### Storage

| Data | Size estimate (10x, per year) |
|---|---|
| Catalog | ~300 products, ~1,000 SKUs, ~30 boxes: < 10 MB |
| Orders | 36,000 orders × ~6 KB (lines, snapshots, history) ≈ 220 MB |
| Users and addresses | ~36,000 users ≈ 30 MB |
| Audit + stock ledger | ~500,000 rows ≈ 150 MB |
| **PostgreSQL total** | **< 1 GB/year** (indexes included ~2x); a 40 GB disk lasts years |
| Images | 300 products × 6 images × 3 sizes × ~150 KB ≈ 1 GB (object storage) |
| Backups | nightly compressed dumps ≈ 100 MB each, 30-day retention ≈ 3 GB |
| Redis | < 100 MB (rate limits, idempotency, cache) |

### Bandwidth

Average page weight ~1.5 MB (mostly images) × 1,000,000 page views ≈ **1.5 TB/month at 10x** (150 GB at launch). Served from the CDN, not the VPS; the origin serves mainly API JSON (~4M × 5 KB ≈ 20 GB/month).

### Email

~2 to 3 emails per order (confirmation, status updates) plus password resets ≈ 10,000/month at 10x. Check the email provider plan limits before launch.

---

## 3. API contracts (URLs only)

All under `/api`. Conventions (envelope, errors, auth cookies, pagination, idempotency) are in [api-design.md](api-design.md). **Built** endpoints exist today; the rest are **planned**. Request/response bodies are defined in each feature spec.

Legend: 🌐 public · 👤 customer (logged in) · 🧑‍🎁 guest or customer (cart cookie) · 🛡️ admin · 🔁 requires `Idempotency-Key`

### Platform
| Method | URL | Access | Status |
|---|---|---|---|
| GET | `/api/health` | 🌐 | Built |

### Identity & Access
| Method | URL | Access | Status |
|---|---|---|---|
| POST | `/api/auth/register` | 🌐 | Built |
| POST | `/api/auth/login` | 🌐 (rate-limited) | Built |
| POST | `/api/auth/logout` | refresh cookie | Built |
| POST | `/api/auth/logout-all` | 👤 | Built |
| POST | `/api/auth/verify-email` | 🌐 | Built |
| POST | `/api/auth/resend-verification` | 🌐 🔁 | Built |
| POST | `/api/auth/refresh` | refresh cookie | Built |
| POST | `/api/auth/forget-password` | 🌐 🔁 | Built |
| POST | `/api/auth/reset-password` | 🌐 | Built |

### Customer Profiles
| Method | URL | Access | Status |
|---|---|---|---|
| GET, PATCH | `/api/user/me` | 👤 | Built |
| GET, POST | `/api/customer/addresses` | 👤 | Built |
| PATCH, DELETE | `/api/customer/addresses/:addressId` | 👤 owner | Built |
| GET, POST | `/api/favorites` (list own; add a product or box) | 👤 | Planned (ADR-0012) |
| DELETE | `/api/favorites/:favoriteId` | 👤 owner | Planned (ADR-0012) |

### Catalog, collections, boxes (storefront reads)
| Method | URL | Access |
|---|---|---|
| GET | `/api/products` (filters: `q`, `ageStage`, `category`, `collection`, `brand`, `price[gte/lte]`; sort; cursor) | 🌐 |
| GET | `/api/products/:slug` | 🌐 |
| GET | `/api/categories` | 🌐 |
| GET | `/api/brands` | 🌐 |
| GET | `/api/age-stages` | 🌐 |
| GET | `/api/collections` | 🌐 |
| GET | `/api/collections/:slug` | 🌐 |
| GET | `/api/occasions` | 🌐 |
| GET | `/api/boxes` (filters: `occasion`, `ageStage`, `collection`, `price[gte/lte]`) | 🌐 |
| GET | `/api/boxes/:slug` | 🌐 |

### Cart
| Method | URL | Access |
|---|---|---|
| GET | `/api/cart` | 🧑‍🎁 |
| POST | `/api/cart/items` | 🧑‍🎁 |
| PATCH | `/api/cart/items/:itemId` | 🧑‍🎁 |
| DELETE | `/api/cart/items/:itemId` | 🧑‍🎁 |
| DELETE | `/api/cart` | 🧑‍🎁 |
| POST | `/api/cart/merge` | 👤 (after login) |

### Checkout, orders, delivery
| Method | URL | Access |
|---|---|---|
| GET | `/api/delivery-zones` | 🌐 |
| POST | `/api/checkout/quote` (server-computed totals for cart + zone) | 🧑‍🎁 |
| POST | `/api/orders` | 🧑‍🎁 🔁 (rate-limited per IP/phone) |
| GET | `/api/orders` | 👤 own orders |
| GET | `/api/orders/:orderNumber` | 👤 owner |
| POST | `/api/orders/:orderNumber/cancel` | 👤 owner (only while `pending_confirmation`) |
| GET | `/api/orders/track/:trackingToken` | 🌐 (unguessable token, rate-limited) |

### Content
| Method | URL | Access |
|---|---|---|
| GET | `/api/content/home` | 🌐 |
| GET | `/api/content/faqs` | 🌐 |
| GET | `/api/content/pages/:slug` (shipping, returns, privacy, terms) | 🌐 |

### Admin (all 🛡️)
| Area | URLs |
|---|---|
| Products | `GET, POST /api/admin/products` · `GET, PATCH /api/admin/products/:productId` · `POST /api/admin/products/:productId/publish` · `POST /api/admin/products/:productId/archive` |
| Variants | `POST /api/admin/products/:productId/variants` · `PATCH, DELETE /api/admin/variants/:variantId` |
| Images | `POST /api/admin/products/:productId/images` · `PATCH, DELETE /api/admin/images/:imageId` |
| Categories / brands | `GET, POST /api/admin/categories` · `PATCH, DELETE /api/admin/categories/:categoryId` · same shape for `/api/admin/brands` |
| Collections | `GET, POST /api/admin/collections` · `PATCH, DELETE /api/admin/collections/:collectionId` · `PUT /api/admin/collections/:collectionId/items` |
| Occasions | `GET, POST /api/admin/occasions` · `PATCH, DELETE /api/admin/occasions/:occasionId` |
| Gift boxes | `GET, POST /api/admin/boxes` · `GET, PATCH /api/admin/boxes/:boxId` · `PUT /api/admin/boxes/:boxId/components` · `POST /api/admin/boxes/:boxId/publish` · `POST /api/admin/boxes/:boxId/archive` · `POST /api/admin/boxes/:boxId/images` |
| Inventory | `GET /api/admin/inventory` (low-stock filter) · `GET /api/admin/inventory/:variantId/movements` · `POST /api/admin/inventory/:variantId/adjustments` 🔁 |
| Orders | `GET /api/admin/orders` · `GET /api/admin/orders/:orderId` · `POST /api/admin/orders/:orderId/transitions` · `POST /api/admin/orders/:orderId/mark-paid` · `PATCH /api/admin/orders/:orderId/fulfillment` (courier, reference) |
| Delivery zones | `GET, POST /api/admin/delivery-zones` · `PATCH /api/admin/delivery-zones/:zoneId` |
| Content | `GET, POST /api/admin/faqs` · `PATCH, DELETE /api/admin/faqs/:faqId` · `GET /api/admin/pages` · `PUT /api/admin/pages/:slug` · `PUT /api/admin/content/home` |
| Customers | `GET /api/admin/customers` · `GET /api/admin/customers/:userId` |
| Audit | `GET /api/admin/audit-logs` |

Phase 2: `POST /api/payments/webhook`, `/api/admin/coupons`, `/api/custom-boxes`.

---

## 4. Initial data model

Ownership follows [module-boundaries.md](module-boundaries.md). Conventions from [data-model.md](data-model.md) apply to every table: `BIGSERIAL` ids, `TIMESTAMPTZ created_at/updated_at`, no column defaults, `VARCHAR(n)`, money `BIGINT *_minor` + `currency CHAR(3)`, named constraints/indexes. Exact columns and limits are fixed in each feature spec and migration.

```
 users ─┬─< customer_addresses                     categories ─< products >─ brands
        ├─< auth_otps, refresh_tokens                               │  ├─< product_images
        ├─< carts ─< cart_items >───────────────┐               │  └─< product_variants ── inventory_items
        └─< orders ─< order_items ─< order_item_components      │            └─< stock_movements
               ├─< order_status_history         │  collections ─< collection_items >─ products
               └── delivery_zones (snapshot)    │  occasions ─< gift_box_occasions >─ gift_boxes
                                                └──────── gift_boxes ─< gift_box_components >─ product_variants
 audit_logs · faqs · content_pages · age_stages (reference)
```

| Module | Table | Key columns (indicative) | Notes |
|---|---|---|---|
| Identity & Access | `users` (built) | email, phone, name, password_hash, system_role | owned by Customer Profiles |
| | `auth_otps`, `refresh_tokens` (built) | see data-model.md | ADR-0013 |
| Customer Profiles | `customer_addresses` (built) | user_id, label, city, street, lat/lng, is_default | add `delivery_zone_id` when zones exist |
| | `favorites` | user_id, item_type (`product`, `gift_box`), product_id?, gift_box_id?, created_at | `uq_favorites_user_id_item`; owned by Customer Profiles (ADR-0012) |
| Catalog | `categories` | slug, name_ar, name_en, parent_id, sort_order | |
| | `brands` | slug, name_ar, name_en | candidate brands are not confirmed suppliers |
| | `products` | slug, name_ar/en, short/full description ar/en, category_id, brand_id, manufacturer, material, care/usage/warnings (ar/en), min_age_months, max_age_months, has_small_parts, country_of_origin, status, can_include_in_boxes, published_at | NULL = unknown; `uq_products_slug`, `uq_products_name_ar`; trigram indexes on names |
| | `product_variants` | product_id, sku, option label (size/color), price_minor, currency, weight_g, dimensions, status | `uq_product_variants_sku`; one default variant for simple products |
| | `product_images` | product_id, variant_id?, object_key, alt_ar, alt_en, sort_order | file in object storage |
| | `age_stages` | code, name_ar/en, min_months, max_months, sort_order | reference data (6 stages) |
| | (admin-only) `product_sourcing` | product_id, supplier name, cost_minor, authenticity status, documents | never exposed publicly; Suppliers module later |
| Collections | `collections`, `collection_items` | slug, names, status · collection_id, product_id or gift_box_id, sort_order | |
| | `occasions`, `gift_box_occasions` | slug, names · links | |
| Gift Boxes | `gift_boxes` | slug, name/description ar/en, price_minor, currency, status, min/max age (computed at publish), personalization flags and max lengths, packaging options | price fixed (ADR-0005) |
| | `gift_box_components` | gift_box_id, variant_id, quantity, sort_order | `uq_gift_box_components_box_variant` |
| | `gift_box_images` | gift_box_id, object_key, alt ar/en, sort_order | |
| Inventory | `inventory_items` | variant_id (PK/FK), quantity_available, low_stock_threshold, updated_at | `chk_inventory_items_quantity_available` (>= 0) |
| | `stock_movements` | variant_id, delta, reason (order, cancel, adjustment, restock), order_id?, actor_user_id?, note, created_at | append-only ledger |
| Cart | `carts` | user_id?, guest_token_hash?, expires_at, updated_at | exactly one of user/guest |
| | `cart_items` | cart_id, item_type (`variant`, `gift_box`), variant_id?, gift_box_id?, quantity, personalization (JSONB, validated) | no prices stored (always re-priced) |
| Shipping | `delivery_zones` | name_ar/en, city, fee_minor, currency, est_days_min/max, is_active | ADR-0003 |
| Orders | `orders` | order_number (public, unique), user_id?, contact name/phone/email, address snapshot fields, delivery_zone_id + zone name/fee snapshot, subtotal/delivery/discount/total `_minor`, currency, payment_method (`cod`), payment_status, status, tracking_token_hash, confirmed_at, cancelled_at, courier_name, courier_reference | idempotent creation; indexes on status, created_at, user_id, phone |
| | `order_items` | order_id, item_type, variant_id?/gift_box_id?, name_ar/en, sku?, unit_price_minor, quantity, line_total_minor, personalization snapshot, gift_message | immutable |
| | `order_item_components` | order_item_id, variant_id, sku, name_ar/en, quantity, allocated_price_minor | box contents snapshot |
| | `order_status_history` | order_id, from_status, to_status, actor_user_id?, reason, created_at | |
| Content | `faqs`, `content_pages` | question/answer ar/en, sort · slug, title/body ar/en, published | |
| Audit | `audit_logs` | actor_user_id, action, entity_type, entity_id, changes (JSONB, no personal data), correlation_id, created_at | append-only |

**Order status lifecycle (proposal for D7, not yet approved):** `pending_confirmation → confirmed → preparing → out_for_delivery → delivered`; `cancelled` allowed from `pending_confirmation`, `confirmed`, `preparing` (stock returned); `delivery_failed` from `out_for_delivery` (admin then cancels/retries). Payment status for COD: `unpaid → paid`.

---

## 5. High-level architecture

```
                         ┌────────────────────── Cloudflare ──────────────────────┐
 Customers / Admins ───▶ │ DNS · TLS · CDN cache · WAF/bot rules · edge rate limits │
 (mobile-first)          └───────────────┬──────────────────────────┬─────────────┘
                                         │                          │ images (CDN)
                                ┌────────▼─────────── VPS (Docker Compose) ─────────────┐
                                │  nginx (reverse proxy, gzip, request limits)          │
                                │     ├── frontend: Next.js 16 (SSR/ISR storefront +    │
                                │     │             admin UI)                            │
                                │     └── backend: Express modular monolith  /api/*     │
                                │           auth · user · addresses · catalog ·         │
                                │           collections · gift-box · inventory · cart · │
                                │           pricing · order · shipping · content · audit│
                                │  postgres (primary DB)      redis (rate limits,       │
                                │                              idempotency, cache)      │
                                └──────┬──────────────────────────────┬─────────────────┘
                                       │ nightly pg_dump              │ uploads / reads
                                ┌──────▼──────────┐          ┌────────▼───────────┐   ┌──────────┐
                                │ Object storage   │          │ Object storage      │   │ Mailjet  │
                                │ (backups bucket) │          │ (media bucket)      │   │ (email)  │
                                └─────────────────┘          └────────────────────┘   └──────────┘
```

Key flows:
- **Browse:** Cloudflare serves cached pages/images; misses go to Next.js (ISR pages revalidated on publish) which calls the backend; public catalog responses are cached in Redis and invalidated on admin changes or stock movements.
- **Place order (COD):** `POST /api/orders` with `Idempotency-Key` → Orders service opens one transaction: load cart → re-validate products/boxes → price via Pricing → deduct stock via Inventory (conditional updates, ordered locks) → insert order + snapshots + status history → commit → send confirmation email (after commit) → clear cart.
- **Admin:** same backend, `/api/admin/*` behind `authenticate` + `authorize(admin)`, every change audited.

Module interaction (one-way): Orders → Cart, Pricing, Inventory, Shipping, Customer Profiles; Cart → Catalog, Gift Boxes, Pricing; Gift Boxes → Catalog, Inventory; Catalog → (none). Payments plugs into Orders in phase 2.

---

## 6. Expected bottlenecks and solutions

| # | Bottleneck / risk | When it appears | Software solution | DevOps / infrastructure solution |
|---|---|---|---|---|
| 1 | **Read spikes** on homepage, listings, box pages | Mother's Day, Ramadan, campaigns | Next.js ISR/static pages with on-publish revalidation; `Cache-Control` on public APIs; Redis cache (`withCache`) for catalog reads, invalidated on change | Cloudflare caches pages and assets at the edge; nginx micro-caching for anonymous GETs |
| 2 | **Image bandwidth** (~1.5 TB/month at 10x) | Always, worse in spikes | Responsive sizes, WebP/AVIF, `next/image`, lazy loading | Object storage + CDN; never serve images from the VPS |
| 3 | **Hot SKU contention / overselling** (many buyers, last units) | Spikes, popular boxes | Conditional atomic stock updates, locks in ascending variant id order, short transactions, `CHECK (quantity_available >= 0)`, idempotent order placement, retry on serialization/deadlock errors | Monitor lock waits (`pg_stat_activity`), alert on deadlocks |
| 4 | **Box availability computation** for listings (joins over components) | Listings at scale | Cache computed availability per box; invalidate on component stock movements; compute in one grouped query per page (no N+1) | — |
| 5 | **Database connections** exhausted | Multiple app instances later | Pool size from config (`DB_POOL_MAX`); no long transactions; no queries inside loops | PgBouncer in transaction mode when running >1 backend instance |
| 6 | **Slow search / filters** | Catalog growth | `pg_trgm` GIN indexes on `name_ar`/`name_en` for `q`; B-tree indexes on filter/sort columns; cursor pagination; `EXPLAIN ANALYZE` in review | `pg_stat_statements` enabled; slow-query log > 200 ms |
| 7 | **Single VPS = single point of failure** | Any hardware/provider issue | Stateless backend (JWT cookies, state in Redis/DB) so it can scale out | Nightly backups + tested restore, uptime monitoring on `/api/health`, infrastructure as a documented compose file; growth path: managed PostgreSQL → 2 app instances behind a load balancer |
| 8 | **Redis outage** | Redis crash/restart | Rate limiter fails open (logged); strict idempotency fails closed only on critical writes (orders, password reset) | Redis with AOF persistence and restart policy; alert on health `redis: down` |
| 9 | **Bots, fake COD orders, brute force** | Launch onward | Rate limits on login, password reset, order placement (per IP + phone), tracking lookups; phone confirmation before preparing; max quantity per order line | Cloudflare WAF, bot fight mode, edge rate limiting on `/api/orders` and `/api/auth/*` |
| 10 | **Email provider failures/slowness** | Provider incidents | Send after commit, with retry and logging; never block order placement on email; introduce a DB outbox table if failures are seen | Monitor provider error rate in logs |
| 11 | **Deploys causing downtime or schema breaks** | Every release | Backward-compatible migrations (expand → migrate → contract); graceful shutdown already implemented | CI: typecheck, unit + integration tests (Postgres/Redis service containers), build images; CD: run migrations then restart containers with health checks; keep previous image for rollback |
| 12 | **Admin reports scanning orders** | Order history grows | Indexed filters, pagination, date-bounded queries; summary queries limited to admins | Read replica only if reports measurably affect storefront latency |
| 13 | **Stale `pending_confirmation` COD orders holding stock** | Normal operation | Admin view of stale unconfirmed orders; configurable auto-cancel window (decision with D7) | Daily report via scheduled job (cron container) |
| 14 | **Unbounded table growth** (stock movements, audit, carts) | Months in | Expire guest carts; partition or archive audit/ledger yearly if needed | Scheduled cleanup job; disk usage alerts |

### DevOps structure

| Area | Plan |
|---|---|
| Environments | `local` (developer machine), `staging` (same compose stack, small VPS or same VPS with separate DB/ports, seeded fake data), `production` |
| Containers | **Backend built** (ADR-0014): multi-stage `backend/Dockerfile`, root `docker-compose.yml` + `.dev.yml` + `.prod.yml` with postgres 17, redis 7, migrate, backend, nginx, db-backup ([deployment-and-environments.md](../operations/deployment-and-environments.md)). Frontend image pending |
| CI | On every push/PR: install, typecheck, lint, unit tests, integration tests against Postgres + Redis service containers, build images |
| CD | On tag: push images to a registry, SSH deploy to the VPS: pull images → run `migrate:latest` → restart services → check `/api/health` → roll back to previous tag on failure |
| Secrets | `.env` files on the server only (permissions 600), never in git or images; separate secrets per environment; rotate JWT secrets with a planned forced re-login |
| Backups | Nightly `pg_dump` to the backups bucket, 30-day retention, monthly restore drill into staging |
| Monitoring | External uptime check on `/api/health` (1 min); Docker logs (JSON lines with correlation IDs) shipped to a log service when needed; error-tracking service (decision pending); disk/CPU/memory alerts on the VPS |
| Security ops | Firewall: only 80/443 (and SSH by key) open; Postgres/Redis not exposed; OS and image updates monthly; dependency audit in CI |

Pending DevOps decisions: CI/CD service (when the repo is connected to GitHub), VPS provider and size, object storage provider, log/error tracking service.
