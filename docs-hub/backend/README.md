---
title: Backend module docs
owner: DAFA Engineering
status: draft
last_verified: 2026-12-04
tags: [backend, modules, index]
related: [../architecture/module-boundaries.md, ../architecture/modular-monolith.md, authentication/identity-and-access.md, customer-profiles/customer-profiles.md]
---

# Backend module docs

Every backend business module of the modular monolith ([ADR-0001](../adr/0001-modular-monolith.md)) has **its own folder here** (`docs-hub/backend/<module>/`) holding its module doc (written with the template below) and any module-specific notes. Feature specs live in `docs-hub/specs/`. A module is not done until its doc is current (backend quality gates). The cross-module map stays in [module-boundaries.md](../architecture/module-boundaries.md); these docs hold the detail.

## Modules

| Module | Doc | Code | Status |
|---|---|---|---|
| Identity & Access | [identity-and-access.md](authentication/identity-and-access.md) | `backend/src/app/auth` | Built; authentication rework in progress ([spec](../specs/authentication.md)) |
| Customer Profiles | [customer-profiles.md](customer-profiles/customer-profiles.md) | `backend/src/app/user`, `backend/src/app/customer-address` | Built (users, addresses); favorites planned |
| Platform health | (no doc: infrastructure endpoint, see [api-design.md](../architecture/api-design.md)) | `backend/src/app/health` | Built |

Planned modules (Catalog, Collections, Gift Boxes, Inventory, Cart, Pricing, Orders, Shipping, Content, Audit) get their doc when approved through `/backend-system-design` and before `/develop-backend`.

## Rules

- Create `docs-hub/backend/<module>/<module>.md` when the module is approved; update it in the same change as the code (`/update-backend-docs`).
- Describe what the code does; mark planned parts **Planned** with the spec or ADR that introduces them.
- Use real paths, table names, error codes and endpoints. Never document a contract the code does not implement.

## Template

```markdown
---
title: "<Module name> module"
owner: DAFA Engineering
status: draft
last_verified: YYYY-MM-DD
tags: [backend, module]
related: [../architecture/module-boundaries.md]
---

# <Module name> module

## 1. Purpose and scope
What the module is responsible for, and what it is not.

## 2. Code location
backend/src/app/<folder>/ with its controller, service, repository, dto, entity, errors, enums, constants.

## 3. Owned data
Tables this module alone reads and writes (columns, constraints, indexes), with links to migrations.

## 4. Use cases / application services
Service methods and what each does (including transactions).

## 5. Public interface (for other modules)
Service methods other modules may call, and the types they return. Everything else is private.

## 6. Dependencies
Other modules' services it calls (direction must follow module-boundaries.md) and infrastructure (DB, Redis, email).

## 7. Business rules and invariants
Numbered, testable rules.

## 8. Authorization and validation
Guards, roles, ownership checks, DTO limits.

## 9. Endpoints
Method, path, auth, success and error codes.

## 10. Configuration
Environment variables the module uses.

## 11. Errors
Error classes and ErrorCode values.

## 12. Side effects and observability
Emails, logs, security events, idempotency, rate limits.

## 13. Tests
Unit and integration suites and what they cover.

## 14. Open questions / planned changes
Links to specs and decisions.
```
