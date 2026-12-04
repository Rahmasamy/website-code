---
title: "ADR-0003: Admin-managed delivery zones with manual fulfillment"
owner: DAFA Engineering
status: approved
last_verified: 2026-12-03
tags: [adr, shipping]
related: [../architecture/system-design.md]
---

# ADR-0003: Admin-managed delivery zones with manual fulfillment

- **Status:** Accepted (2026-12-03) · decides D2
- **Deciders:** Project owner

## Context

Launch areas at the time: Obour City, Fifth Settlement, Madinaty, Rehab, 6th of October, Sheikh Zayed (amended by [ADR-0012](0012-launch-scope-and-frontend-cleanup.md): all of Egypt). No courier provider is chosen. Fees may differ by distance.

## Decision

- A **Shipping module** owns `delivery_zones`: Arabic/English name, fee in minor units, estimated delivery days (min/max), active flag. Admins manage zones; the storefront offers only active zones.
- Checkout requires a zone; the fee and zone name are **snapshotted** on the order.
- Fulfillment is manual: an admin hands the order to a courier or own driver and moves the order status (`preparing → out_for_delivery → delivered`), optionally recording a courier name and tracking reference.

## Consequences

- No external dependency at launch; areas and fees change without deployments.
- A courier API can be added later as an adapter that creates shipments and updates statuses; the zone and order models stay the same.
- Free-delivery promotions, if wanted, become a pricing rule rather than a zone change.
