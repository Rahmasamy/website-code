---
title: "ADR-0004: Stock tracked per variant (SKU)"
owner: DAFA Engineering
status: approved
last_verified: 2026-12-03
tags: [adr, inventory, catalog]
related: [../architecture/system-design.md, 0005-box-fixed-price-derived-stock.md]
---

# ADR-0004: Stock tracked per variant (SKU)

- **Status:** Accepted (2026-12-03) · decides D3
- **Deciders:** Project owner

## Decision

- Every sellable unit is a **product variant** with a unique SKU (size, color, etc.). Products without options have exactly one default variant.
- The **Inventory module** owns stock per variant (`inventory_items.quantity_available`) and an append-only `stock_movements` ledger (order deduction, cancellation return, manual adjustment with actor and reason).
- Stock changes use conditional atomic updates inside transactions; `CHECK (quantity_available >= 0)` is the last line of defense.
- One location only. Multi-warehouse stock is out of scope until a second location exists.

## Consequences

- Carts, boxes and orders always reference a variant id, never just a product.
- Admin UI must manage variants even for single-variant products (hidden behind a "default variant").
- The ledger gives an audit trail and lets stock be reconciled (`sum(movements) = quantity_available`).
