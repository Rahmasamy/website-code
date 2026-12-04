---
title: Modular monolith
owner: DAFA Engineering
status: approved
last_verified: 2026-12-03
tags: [architecture]
related: [../adr/0001-modular-monolith.md, module-boundaries.md, data-model.md]
---

# Modular monolith

DAFA's backend is one deployable application with one primary PostgreSQL database, divided into business modules with explicit ownership ([ADR-0001](../adr/0001-modular-monolith.md)).

## Principles

1. **One deployment unit.** All modules ship together in `backend/`.
2. **One database, logical ownership.** Every table has exactly one owning module. Sharing a database does not mean sharing tables.
3. **Public interfaces, private internals.** A module's service methods are its API. Its repositories, entities, DTOs and tables are private.
4. **Cross-module use cases** call the other module's service (injected via tsyringe), or are orchestrated by an application service in the module that owns the use case.
5. **No circular dependencies.** If two modules need each other, move the shared concept to the module that owns it or introduce an orchestrating service.
6. **Small shared kernel.** `src/lib` (infrastructure) and `src/pkg` (provider adapters) contain only genuinely cross-cutting code: config, logging, errors, HTTP helpers, auth guard, DI, cache, email, time. No business rules there.
7. **Transactions inside the monolith.** Atomic operations use `db.transaction()`; a service that orchestrates several modules passes the `trx` through their service methods.
8. **No distributed machinery by default.** No message broker, distributed transactions, service discovery, service mesh or service-to-service auth. Background jobs or an outbox need a demonstrated requirement and an ADR.

## What this looks like in code

- `auth` never queries `users`; it calls `UserService.findForAuthentication`, `findActiveById` and `changePassword`.
- `customer-address` scopes every query by `user_id` and only exposes response shapes, never entities.
- Planned `orders` will read product data through the catalog service and store its own immutable snapshots rather than joining catalog tables at read time.

## Review checklist

- Does any repository query a table owned by another module?
- Does any module import another module's `repository/` or `dto/`, or touch its tables? (Importing its service, enums, constants and the types its service methods return is fine; e.g. `auth` uses the `User` entity returned by `UserService`.)
- Is new shared code in `lib/` truly cross-cutting, or a business rule that belongs to a module?
- Are multi-module writes atomic?

The skill `modular-monolith-boundaries` and agent `flow-backend-code-reviewer` apply this checklist.
