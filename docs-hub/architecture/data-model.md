---
title: Data model
owner: DAFA Engineering
status: draft
last_verified: 2026-12-03
tags: [architecture, database]
related: [module-boundaries.md, ../product/catalog-taxonomy.md, ../product/gift-box-strategy.md]
---

# Data model

PostgreSQL, accessed through Knex. Schema changes are raw-SQL migrations in `backend/src/migrations/` (skill `write-migration`).

## Current tables

### `users` (Customer Profiles)
| Column | Type | Notes |
|---|---|---|
| id | BIGSERIAL PK | |
| email | VARCHAR(254) NOT NULL | `uq_users_email` |
| phone | VARCHAR(15) NOT NULL | `uq_users_phone`; digits only (validated in DTO) |
| name | VARCHAR(100) NOT NULL | |
| password_hash | VARCHAR(255) NOT NULL | bcrypt, rounds from config |
| system_role | VARCHAR(20) NOT NULL | `chk_users_system_role`: `customer`, `admin`; `idx_users_system_role` |
| created_at, updated_at | TIMESTAMPTZ NOT NULL | set by the application |
| deleted_at | TIMESTAMPTZ NULL | soft delete; queries filter `deleted_at IS NULL` |

### `auth_otps` (Identity & Access)
| Column | Type | Notes |
|---|---|---|
| id | BIGSERIAL PK | |
| user_id | BIGINT NOT NULL | `fk_auth_otps_user_id` → users ON DELETE CASCADE |
| purpose | VARCHAR(30) NOT NULL | `chk_auth_otps_purpose`: `email_verification`, `password_reset`; `idx_auth_otps_user_id_purpose` |
| otp_hash | CHAR(64) NOT NULL | SHA-256 of the 6-digit code |
| failed_attempts | SMALLINT NOT NULL | locked at `OTP_MAX_ATTEMPTS` |
| expires_at | TIMESTAMPTZ NOT NULL | |
| consumed_at, invalidated_at | TIMESTAMPTZ NULL | single use; superseded by a newer code |
| created_at | TIMESTAMPTZ NOT NULL | |

### `refresh_tokens` (Identity & Access)
| Column | Type | Notes |
|---|---|---|
| id | BIGSERIAL PK | |
| user_id | BIGINT NOT NULL | `fk_refresh_tokens_user_id` → users ON DELETE CASCADE; `idx_refresh_tokens_user_id` |
| family_id | UUID NOT NULL | session family; `idx_refresh_tokens_family_id` |
| token_hash | CHAR(64) NOT NULL | `uq_refresh_tokens_token_hash` |
| expires_at | TIMESTAMPTZ NOT NULL | sliding expiry |
| family_expires_at | TIMESTAMPTZ NOT NULL | absolute cap |
| used_at, revoked_at | TIMESTAMPTZ NULL | rotation and revocation |
| revoked_reason | VARCHAR(20) NULL | `logout`, `logout_all`, `password_reset`, `reuse_detected` |
| created_at | TIMESTAMPTZ NOT NULL | |

Migration `20261204120000_auth_otps_refresh_tokens_email_verification.ts` also adds `users.email_verified_at TIMESTAMPTZ NULL` (existing users backfilled as verified) and drops `password_resets`.

### `customer_addresses` (Customer Profiles)
| Column | Type | Notes |
|---|---|---|
| id | BIGSERIAL PK | |
| user_id | BIGINT NOT NULL | `fk_customer_addresses_user_id` → users ON DELETE CASCADE; `idx_customer_addresses_user_id` |
| label | VARCHAR(50) | e.g. "Home" |
| country / city | VARCHAR(60) | Egypt service areas are a pending decision |
| street | VARCHAR(150) | |
| building | VARCHAR(50) NULL | |
| apartment_number | VARCHAR(20) NULL | |
| type | VARCHAR(20) | `chk_customer_addresses_type`: office, home, public_place |
| lat, lng | DECIMAL(10,7) | |
| is_default | BOOLEAN NOT NULL | `uq_customer_addresses_user_id_default`: at most one default per user (partial unique index) |
| created_at, updated_at | TIMESTAMPTZ NOT NULL | |

> The inherited migrations were rewritten in December 2026 (restaurant-domain tables removed). Existing development/test databases must be reset once: `npm run db:reset` then `npm run migrate:latest` (see quickstart).

## Conventions

- Tables plural snake_case; `id BIGSERIAL`; foreign keys `BIGINT`.
- Constraint/index names: `idx_<table>_<column>`, `fk_<table>_<column>`, `uq_<table>_<column>`, `chk_<table>_<column>`.
- **No column defaults.** Every value is supplied by the application, so a forgotten field fails loudly.
- `VARCHAR(n)` with realistic limits mirrored in module `constants.ts` and DTO `@MaxLength`.
- Times are `TIMESTAMPTZ`, written in UTC by the application (`nowUtc()`).
- Index every column used for lookup, filtering or sorting, and every foreign key.
- BIGINT values are parsed as JS numbers (`lib/knex/knex.ts`); ids stay well below 2^53.
- Soft delete only where history matters (users today); justify it per table.

## Rules for commerce data (planned modules)

- **Money**: `BIGINT` minor units (piastres) plus a `currency CHAR(3)` (`EGP`). No floats, no `DECIMAL` arithmetic in JS. The backend computes every total; client-submitted prices are ignored.
- **Order snapshots**: order lines copy product name (ar/en), SKU, variant, unit price, quantity, discounts, box contents and personalization at purchase time. Catalog edits never change existing orders.
- **Inventory**: stock changes happen in transactions with row locks (`SELECT ... FOR UPDATE`) or conditional updates (`UPDATE ... SET stock = stock - ? WHERE stock >= ?`) to prevent overselling. Manual adjustments record actor, reason and timestamp.
- **Unknown vs empty**: optional product facts use NULL for "unknown/not verified"; empty strings are not used as "unknown".
- **Audit**: admin catalog changes, stock adjustments and order status transitions are recorded by the Audit module.

## Planned tables

The initial model for all planned modules (catalog, collections, gift boxes, inventory, cart, shipping, orders, content, audit) is in [system-design.md, section 4](system-design.md#4-initial-data-model). Decided: stock per SKU (ADR-0004), box fixed price with derived availability (ADR-0005), guest carts and orders (ADR-0006), bilingual `*_ar`/`*_en` fields (ADR-0008), media in object storage (ADR-0007).

## Pending data decisions

Tracked in the decisions log in [product-requirements.md](../product/product-requirements.md): a `customers` profile table referencing `users` (D12), order status lifecycle (D7), coupons (D17).
