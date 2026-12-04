---
title: Module boundaries
owner: DAFA Engineering
status: draft
last_verified: 2026-12-03
tags: [architecture, modules]
related: [modular-monolith.md, data-model.md, api-design.md, ../product/product-requirements.md]
---

# Module boundaries

Conceptual modules from the product plan mapped onto the real backend (`backend/src/app/`). **Built** modules exist in code today. **Planned** modules are approved concepts with no code; each is designed through `/backend-system-design` and gets a `docs-hub/backend/<module>/<module>.md` before implementation. **Deferred** modules wait on business or provider decisions.

## Module map

| Module | Status | Code location | Owns (tables) | Public service API | Depends on |
|---|---|---|---|---|---|
| Identity & Access | **Built** | `app/auth` | `auth_otps`, `refresh_tokens` | `AuthService`: register, verifyEmail, resendVerification, login, forgetPassword, resetPassword, refresh, logout, logoutAll | Customer Profiles (`UserService`), email provider |
| Customer Profiles | **Built** (users + addresses); favorites planned (ADR-0012) | `app/user`, `app/customer-address`, `app/favorite` (planned) | `users`, `customer_addresses`, `favorites` (planned) | `UserService`: create, getByUserId, updateProfile, findForAuthentication, findActiveById, changePassword, markEmailVerified · `CustomerAddressService`: getByUserId, create, update, remove · `FavoriteService` (planned): list, add, remove | Catalog, Gift Boxes (read, to validate items) |
| Platform health | **Built** | `app/health` | — | `GET /api/health` | DB, Redis |
| Catalog | Planned | `app/catalog` | products, variants, brands, categories, media, age suitability | read models for storefront; admin CRUD | Inventory (availability) |
| Collections | Planned | `app/collection` | collections, collection items | listing by collection | Catalog |
| Gift Boxes | Planned | `app/gift-box` | box definitions, box components, personalization rules | box details, composition validation | Catalog, Inventory, Pricing |
| Inventory | Planned | `app/inventory` | stock levels, adjustments, reservations | reserve, release, adjust (with reason), availability | — |
| Cart | Planned | `app/cart` | carts, cart items | add/update/remove items, price preview | Catalog, Gift Boxes, Pricing, Inventory |
| Pricing & Promotions | Planned (promotions pending) | `app/pricing` | price rules, coupons (if approved) | price quote for a cart/box | Catalog |
| Orders | Planned | `app/order` | orders, order lines (immutable snapshots), status history | place order, transition status, history | Cart, Pricing, Inventory, Customer Profiles |
| Content & Store Settings | Planned | `app/content` | FAQs, policy pages, homepage content, delivery areas | public content reads; admin edits | — |
| Audit & Activity | Planned | `app/audit` | audit log | record(actor, action, entity, before/after) | — |
| Payments | Phase 2 (COD at launch is a field on the order, ADR-0002) | — | payments (phase 2) | `PaymentMethod` interface | Orders |
| Shipping & Fulfillment | Planned (zones + manual fulfillment, ADR-0003) | `app/shipping` | `delivery_zones` | list active zones, quote fee | — |
| Notifications | Deferred (beyond password reset email) | — | — | — | — |
| Suppliers & Procurement | Deferred (scope undecided) | — | — | — | Catalog |
| Admin Operations | Not a module | Admin endpoints live in the owning module behind `authorize(SystemRole.ADMIN)` | — | — | — |

Folder names above for planned modules are proposals; confirm them in each module's spec. The planned tables and URLs per module are in [system-design.md](system-design.md) (sections 3 and 4).

## Boundary rules

1. A table has exactly one owning module; only that module's repositories query it.
2. Other modules call the owner's service. They may import its service, enums, constants and returned types, never its `repository/` or `dto/`.
3. Dependencies point one way. Allowed direction: Orders → Cart → Gift Boxes → Catalog; Orders/Cart → Pricing, Inventory; everything → Customer Profiles (read). Catalog never depends on Orders or Cart.
4. Order placement is orchestrated by the Orders service inside one transaction that calls Inventory (reserve/deduct) and records snapshots.
5. Admin endpoints are owned by the module whose data they change and are protected with `authenticate` + `authorize(SystemRole.ADMIN)`.
6. Removed from the inherited codebase and not to be reintroduced: restaurant, branch, restaurant RBAC, `/internal` sync routes.

## Standard module layout

```
app/<module>/
  routes.ts                    # Router; resolves the controller from the container; applies guards/limits
  controller/<module>.controller.ts
  service/<module>.service.ts  # business rules, transactions, public API
  repository/<module>.repo.ts  # Knex only; explicit column lists
  dto/<module>.dto.ts          # class-validator request DTOs with MaxLength from constants
  entity/<entity>.entity.ts
  errors.ts  enums.ts  constants.ts
```

Register repository, service and controller in `lib/di/container.ts` with symbols in `lib/di/tokens.ts`, mount the router in `src/routes.ts`, add error codes to `lib/error/error-codes.ts`.
