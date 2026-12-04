---
name: order-lifecycle
description: DAFA order placement, immutable snapshots, idempotency, status transitions, cancellation and audit. Use when designing or implementing checkout, orders, order status changes, cancellations, returns or payment/shipping webhooks.
---

# Order lifecycle (DAFA)

Orders is a **planned** module. Open decisions: status lifecycle and cancellation (D7), returns (D8), payment provider (D1), shipping (D2), reservation timing (D6).

## Placement (one transaction)

1. Require `Idempotency-Key` (`idempotency({strict: true})`) so retries cannot create duplicate orders.
2. Load the cart server-side; re-validate each line: product published, available stock, age compatibility of box components, personalization rules.
3. Re-price with the Pricing service (minor units); ignore client totals.
4. Reserve or deduct stock through the Inventory service using the same `trx`.
5. Insert the order and order lines with **snapshots** (names ar/en, SKU, variant, unit price, quantity, discounts, box contents, personalization, delivery address copy).
6. Record the initial status in a status-history table; commit. Send notifications after commit.

## Status transitions

- Model statuses as an enum and allowed transitions as an explicit map in the Orders service; reject anything else with a `ConflictError`.
- Every transition records actor, from, to, reason and timestamp (Audit).
- Draft proposal to confirm in `/backend-system-design`: `pending_payment → confirmed → preparing → out_for_delivery → delivered`, with `cancelled` from pending/confirmed. Do not implement until D7 is decided.

## Payments and webhooks (after D1)

- A failed or abandoned payment releases reserved stock.
- Webhooks: verify the provider signature, process idempotently by provider event id, never trust amounts from the client.

## Privacy

Customers see only their own orders (query scoped by `user_id`). Gift messages and addresses are never logged.
