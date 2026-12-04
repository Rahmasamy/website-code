---
name: rtl-ltr-localization
description: Arabic-first RTL rules for the DAFA frontend - document direction, logical Tailwind utilities, LTR islands for codes/phones/emails, numbers, EGP currency and dates, bilingual product names, and the plan for English. Use for any layout, text, number or price rendering.
---

# RTL/LTR and localization

Decision: ADR-0008 (Arabic UI first; Arabic + English content fields; English UI later). Reference: `docs-hub/frontend/localization-and-rtl.md`.

## Current state

- Arabic only: `<html lang="ar" dir="rtl">` in `src/app/layout.tsx`; `body { direction: rtl; text-align: right; }` in `globals.css`.
- No i18n library; UI strings are hardcoded Arabic in components. Adding a library (and an English UI) is a decision for `/frontend-system-design`.
- Prices are hardcoded strings like `"999 ج.م"` (mock data).

## Rules

1. **Logical utilities** for spacing and position: `ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`, `text-start`, `text-end`, `rounded-s-*`, `border-s`. Avoid `ml/mr/pl/pr/left/right/text-left/text-right` in new code (existing uses: `left-3`, `pl-11`, `mr-1`, 46× `text-right`; fix when touching).
2. **LTR islands** with `dir="ltr"` only for emails, phone numbers, OTP codes, URLs and SKUs (pattern already used in auth forms, checkout, profile, footer phone).
3. **Directional icons** (arrows, chevrons) must flip in RTL (`rtl:rotate-180` or direction-aware icons).
4. **Numbers and currency**: format with `Intl.NumberFormat("ar-EG", { style: "currency", currency: "EGP" })` from minor units ÷ 100 at render time; be consistent across the site (decide Arabic-Indic vs Latin digits once in the design decision; do not mix).
5. **Dates**: `Intl.DateTimeFormat("ar-EG", …)`; store and send ISO UTC.
6. **Product names**: show `name_ar`; show `name_en` where useful (brand names, SKUs) with `lang="en"` on that element.
7. Keep strings close to their component for now; when an i18n library is approved, move them to translation keys named `<module>.<component>.<key>`.
8. Test RTL in E2E (`html[dir=rtl]` assertion exists in `e2e/storefront.spec.ts`) and visually at mobile widths.
