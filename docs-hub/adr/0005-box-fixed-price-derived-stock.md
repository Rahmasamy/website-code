---
title: "ADR-0005: Gift boxes have a fixed price and derived availability"
owner: DAFA Engineering
status: approved
last_verified: 2026-12-03
tags: [adr, gift-boxes, pricing, inventory]
related: [../architecture/system-design.md, 0004-sku-level-stock.md, ../product/gift-box-strategy.md]
---

# ADR-0005: Gift boxes have a fixed price and derived availability

- **Status:** Accepted (2026-12-03) · decides D4 and D5
- **Deciders:** Project owner

## Decision

- An admin sets each curated box's **price** (`price_minor`), which includes curation and packaging. It is not computed from component prices.
- A box has **no stock of its own**. It is available when every component variant has `quantity_available >= component quantity × requested boxes`.
- Ordering a box deducts each component variant in the same transaction, locking the variant rows in ascending id order to avoid deadlocks.
- The order line stores the box price and a snapshot of each component (name, SKU, variant, quantity), plus an internal allocation of the box price across components for reporting.
- Build Your Own Box is deferred to phase 2 (ADR-0008).

## Consequences

- Items sold individually and inside boxes share one stock pool, so neither can oversell the other.
- Box availability must be computed for listings; cache it per box and invalidate on any stock movement of its components (see system design, bottlenecks).
- Admins see which boxes become unavailable when a component runs low (low-stock view).
