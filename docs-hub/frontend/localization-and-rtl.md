---
title: Localization and RTL
owner: DAFA Frontend
status: draft
last_verified: 2026-12-04
tags: [frontend, localization, rtl]
related: [accessibility.md, ../adr/0008-bilingual-content-and-custom-box-later.md, seo.md]
---

# Localization and RTL

Decision: [ADR-0008](../adr/0008-bilingual-content-and-custom-box-later.md): Arabic UI first; catalog content has `*_ar` and `*_en` fields; an English UI may come later. Skill: `rtl-ltr-localization`.

## Current state

| Aspect | State |
|---|---|
| Locales | Arabic only; no locale routing |
| Direction | `<html lang="ar" dir="rtl">`; `body { direction: rtl; text-align: right; }` |
| Strings | Hardcoded Arabic in components; no i18n library |
| LTR islands | `dir="ltr"` for emails/phones/codes in auth forms, checkout, profile, footer phone, OTP |
| Numbers / currency | Hardcoded strings like `"999 ج.م"` (mock data) |
| Dates | Not rendered yet |
| Directional utilities | Mostly fine; some physical classes (`left-3`, `right-*`, `pl-11`, `mr-1`) and 46 `text-right` |

## Rules

1. Logical Tailwind utilities (`ms/me/ps/pe/start/end`, `text-start/end`) in new code.
2. `dir="ltr"` only for codes, emails, phones, URLs, SKUs.
3. Directional icons flip in RTL.
4. Prices: format from minor units with `Intl.NumberFormat("ar-EG", { style: "currency", currency: "EGP" })`; one consistent digit style across the site (decide Arabic-Indic vs Latin digits in a design decision).
5. Dates: `Intl.DateTimeFormat("ar-EG")` from ISO UTC values.
6. Product names: Arabic primary; English names where useful with `lang="en"`.
7. Copy tone: warm Egyptian Arabic for marketing; clear Modern Standard Arabic for safety, care and legal text.

## If an English UI is approved

Choose an i18n approach (library and locale routing such as `/en/...`) through `/frontend-system-design`; move strings to keys named `<module>.<component>.<key>`; make layouts direction-agnostic (already required by rule 1); set `lang`/`dir` per locale; add `hreflang` alternates (see [seo.md](seo.md)).
