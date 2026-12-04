---
name: inventory-consistency
description: Concurrency-safe stock management for DAFA - reservations, deductions, releases, manual adjustments and box component stock in PostgreSQL. Use when implementing or reviewing anything that reads or changes stock.
---

# Inventory consistency (DAFA)

Inventory is a **planned** module that owns stock tables. Open decisions: stock granularity (D3), box stock model (D4), reservation timing (D6). Do not implement policy before they are decided.

## Mechanics (PostgreSQL + Knex)

- All stock changes happen inside `db.transaction()`.
- Prefer a conditional atomic update; check affected rows:
  ```ts
  const updated = await trx("stock_levels")
    .where({sku_id: skuId})
    .andWhere("available", ">=", qty)
    .update({available: trx.raw("available - ?", [qty]), updated_at: now});
  if (updated === 0) throw new InsufficientStockError();
  ```
- When several rows change together (a box's components), lock them in a consistent order (`ORDER BY id ... FOR UPDATE`) to avoid deadlocks.
- Add a `CHECK (available >= 0)` constraint as the last line of defense (name `chk_<table>_available`).
- No column defaults: inserts always set quantities explicitly.

## Reservations

- A reservation row records sku, quantity, order/cart reference, `expires_at`, status. Every reservation has a release path: explicit cancel, payment failure, or expiry. Expired reservations must be released by a scheduled process (needs an ADR when introduced).
- Placing an order converts reservations to deductions in the same transaction as order creation.

## Adjustments

Manual adjustments record actor (admin user id), reason (enum + note), delta, before/after and timestamp, and are audited. Never update stock without a reason.

## Tests to require

Two concurrent orders for the last unit: exactly one succeeds. Failed payment releases stock. Adjustment without reason rejected. `available` never negative.
