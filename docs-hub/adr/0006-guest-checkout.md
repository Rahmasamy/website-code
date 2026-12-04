---
title: "ADR-0006: Guest checkout"
owner: DAFA Engineering
status: approved
last_verified: 2026-12-03
tags: [adr, cart, orders, identity]
related: [../architecture/system-design.md]
---

# ADR-0006: Guest checkout

- **Status:** Accepted (2026-12-03) · decides D10
- **Deciders:** Project owner

## Decision

- Guests can build a cart and place an order without an account.
- A guest cart is identified by a random token in an httpOnly cookie (`cart_token`); only its SHA-256 hash is stored. Guest carts expire after an inactivity period set in config.
- At checkout a guest provides name, phone (required), optional email and a delivery address; these are stored on the order as a snapshot, not as a user.
- Guests track an order with an unguessable tracking link (`/api/orders/track/:trackingToken`, token hashed in the DB).
- When a guest logs in or registers, `POST /api/cart/merge` merges the guest cart into the user's cart.
- Order placement and guest tracking are rate-limited per IP and per phone.

## Consequences

- `orders.user_id` and `carts.user_id` are nullable; every order has contact fields of its own.
- Customers' "my orders" lists only orders with their `user_id`; linking past guest orders to a new account (by verified phone/email) is a later feature.
- Privacy: tracking pages show status and items but mask the phone and address.
