---
title: "ADR-0001: Modular monolith"
owner: DAFA Engineering
status: approved
last_verified: 2026-12-03
tags: [adr, architecture]
related: [../architecture/modular-monolith.md, ../architecture/module-boundaries.md]
---

# ADR-0001: Build the backend as a modular monolith

- **Status:** Accepted (2026-12-03)
- **Deciders:** Project owner

## Context

DAFA is an early-stage e-commerce brand (curated baby and mother gift boxes, Egypt). The backend was bootstrapped from an earlier food-ordering project that contained microservice leftovers: `/internal` "inter-service sync" routes guarded by an internal API key, restaurant/branch domains and restaurant-scoped RBAC. The team is small, the domain is still being discovered, and correctness concerns (stock, pricing, order snapshots) benefit from local ACID transactions.

## Decision

- One deployable Express backend (`backend/`) and one PostgreSQL database.
- Business capabilities are modules under `backend/src/app/<module>/` with explicit data ownership and a public service API.
- Cross-module calls go through the owning module's service; no module reads or writes another module's tables.
- Atomic business operations (order placement, stock reservation) use database transactions.
- No microservices, service-to-service auth, internal sync APIs, message brokers, service discovery or distributed transactions. Background jobs or an outbox are added only for a demonstrated reliability need, through a new ADR.
- The restaurant, branch, RBAC and `/internal` code was removed (December 2026) as part of adopting this decision.

## Consequences

- Positive: simple deployment and local development, strong consistency, easy refactoring of boundaries while the domain evolves.
- Negative: one deployment scales as a unit; boundary discipline is enforced by convention and review (skill `modular-monolith-boundaries`, agent `flow-backend-code-reviewer`) rather than by network isolation.
- Revisit only with evidence (e.g. a module with clearly different scaling or availability needs) and explicit approval via `/backend-system-design`.
