---
name: modular-monolith-boundaries
description: DAFA backend module ownership and dependency rules. Use when adding or changing a backend module, a cross-module call, a table, or shared code in backend/src/lib or backend/src/pkg, and when reviewing for coupling.
---

# Modular monolith boundaries (DAFA backend)

Source of truth: `docs-hub/architecture/modular-monolith.md`, `docs-hub/architecture/module-boundaries.md`, `docs-hub/adr/0001-modular-monolith.md`.

## Rules

1. **One owner per table.** Only the owning module's `repository/` queries it. Current owners: `users`, `customer_addresses` → Customer Profiles (`app/user`, `app/customer-address`); `password_resets` → Identity & Access (`app/auth`).
2. **Cross-module = service call.** Inject the other module's service via its `TOKENS` symbol. You may import its service, enums, constants and the types its service returns. Never import its `repository/` or `dto/`, never join its tables.
   - Example in code: `AuthService` uses `UserService.findForAuthentication / findActiveById / changePassword` instead of the users repository.
3. **One-way dependencies.** Orders → Cart → Gift Boxes → Catalog; Orders/Cart → Pricing, Inventory; any → Customer Profiles (read). Never the reverse. A cycle means a concept is in the wrong module or needs an orchestrating service.
4. **Transactions across modules**: the orchestrating service opens `db.transaction()` and passes `trx` into the other services' methods (add an optional `trx?: Knex.Transaction` parameter to the callee).
5. **Shared code stays small.** `lib/` = app infrastructure (config, di, error, http, logger, auth guard, correlation, idempotency, rate-limit, cache init, knex, validation). `pkg/` = provider adapters behind interfaces (cache, email) and generic utils (time). No business rules in either.
6. **Forbidden**: microservice patterns (internal HTTP sync routes, API keys between modules, message brokers, duplicated data owned elsewhere), and the removed restaurant/branch/RBAC domains.

## Adding a module

1. Confirm the module is approved and create its doc `docs-hub/backend/<module>/<module>.md` from the template in `docs-hub/backend/README.md` (via `/backend-system-design`).
2. Create `app/<module>/` with `routes.ts`, `controller/`, `service/`, `repository/`, `dto/`, `entity/`, `errors.ts`, `enums.ts`, `constants.ts` (singular folder names).
3. Register repository, service, controller in `lib/di/container.ts`; add symbols to `lib/di/tokens.ts`.
4. Mount the router in `src/routes.ts`; add error codes to `lib/error/error-codes.ts`.
5. Update `module-boundaries.md` (status, owned tables, public API) and the module doc.

## Review checklist

- `grep -rn "from \"../../<other-module>/repository" backend/src/app` returns nothing.
- No repository references a table it does not own.
- New `lib/` or `pkg/` code has no domain vocabulary (product, order, box, stock).
