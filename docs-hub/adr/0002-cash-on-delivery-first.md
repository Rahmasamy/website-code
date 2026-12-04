---
title: "ADR-0002: Cash on delivery first, card gateway in phase 2"
owner: DAFA Engineering
status: approved
last_verified: 2026-12-03
tags: [adr, payments, orders]
related: [../architecture/system-design.md, 0004-sku-level-stock.md]
---

# ADR-0002: Cash on delivery first, card gateway in phase 2

- **Status:** Accepted (2026-12-03) · decides D1 and D6
- **Deciders:** Project owner

## Context

DAFA needs a payment method for launch. Online card payment requires a provider contract, signed webhooks, idempotent payment processing, timed stock reservations and refunds through the provider. Premium boxes (about EGP 5,000 to 8,000) carry a refused-delivery risk under cash on delivery (COD).

## Decision

- Launch with **COD only**. Orders are created with `payment_method = cod`, `payment_status = unpaid`; an admin marks them paid when the courier settles.
- A **Payments module** is defined behind an interface (`PaymentMethod`) so a local card gateway can be added in phase 2 without changing order placement.
- **Stock is deducted at order placement** (inside the order transaction) and returned when an order is cancelled (D6). No timed reservations in phase 1.
- Orders start in `pending_confirmation`; the team confirms each order by phone or WhatsApp before preparing it, to reduce refused deliveries.

## Consequences

- No webhook endpoint, signature verification or reservation-expiry job before launch.
- Unconfirmed or refused COD orders hold stock until an admin cancels them; the admin order list must surface stale `pending_confirmation` orders.
- Phase 2 (card) adds: `payments` table, `POST /api/payments/webhook`, reservations with expiry, refunds. Revisit stock timing (D6) then.
- Abuse risk (fake COD orders) is mitigated with rate limits per phone/IP on order placement and the confirmation step.
