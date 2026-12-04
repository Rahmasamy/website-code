---
title: Gift-box experience (storefront)
owner: DAFA Frontend
status: draft
last_verified: 2026-12-04
tags: [product, gift-boxes, ux]
related: [gift-box-strategy.md, age-stage-filtering.md, ../adr/0005-box-fixed-price-derived-stock.md, ../adr/0008-bilingual-content-and-custom-box-later.md]
---

# Gift-box experience

Business rules: [gift-box-strategy.md](gift-box-strategy.md). Box price is fixed by the admin and availability derives from component stock (ADR-0005); the custom box builder is phase 2 (ADR-0008).

## Box page

| Section | Behavior |
|---|---|
| Gallery | Real box photography; `alt` from data |
| Title, subtitle, price | From the API; price formatted in EGP; no "original price" unless the API provides a real previous price |
| Stages | The box's age stages (intersection of its items) with ranges |
| Included items | Name and quantity per item, clearly titled "ماذا يوجد في البوكس" |
| Optional add-ons | Separate section, each with its own price and "add" control |
| Personalization | Only fields the box enables: baby's name, gift message (with visible character limit), card on/off, packaging option; preview text exactly as printed |
| Quantity and add to cart | Stepper + primary button; disabled with a reason when unavailable; confirmation announced via `aria-live`; "view cart" link (no decorative icons, decision 2026-12-04) |
| Care and shipping | Accordions with verified care info and delivery info (zone-based fees, COD) |

## Cart and checkout

Personalization travels with the cart item exactly; editing it re-validates; prices are re-confirmed by the backend at checkout; changed or unavailable components are explained before the order is placed.

## Current implementation

`src/modules/SingleBox/SingleBoxPage.tsx` on mock data: gallery, contents list, gift card switch (`role="switch"`), 150-character gift message, quantity stepper, add-to-cart confirmation, care/shipping accordions. It shows hardcoded delivery text ("التوصيل متاح لجميع المحافظات"). Delivery does cover all of Egypt (ADR-0012), but the text and fees must come from content/delivery-zone data once integrated.
