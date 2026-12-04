---
name: brand-content-integrity
description: Rules for DAFA customer-facing content - product descriptions, box copy, marketing text, SEO metadata, Arabic/English translation and AI-drafted content - so it stays on-brand and never makes unsupported claims. Use whenever writing, translating, generating or reviewing copy.
---

# Brand content integrity (DAFA)

References: `docs-hub/product/brand-guide.md`, `docs-hub/product/age-stage-guidelines.md`.

## Voice

Warm, reassuring, elegant, concise. Arabic first (Egyptian Arabic for marketing copy, clear Modern Standard Arabic for safety and care text), English product names where useful. Premium comes from care and accuracy, not superlatives.

## AI may

Draft descriptions **from verified specifications**, translate Arabic/English, suggest category and age tags for human review, draft SEO metadata, summarize supplier catalogs, suggest box combinations from approved products, draft support replies from approved policies, list missing catalog data.

## AI must not

- Invent specifications, materials, dimensions, certifications, safety claims, stock, prices, suppliers or delivery promises.
- Publish without human approval: AI content is stored as **draft** with its source references (spec sheet, label photo, supplier document).
- Override age restrictions or warnings; promise medical, developmental or health benefits.
- Decide refunds or cancellations without an approved policy.
- Receive customer personal data unless an approved provider and purpose exist.

## Claims that always need evidence

authentic / original, certified, organic, natural / 100% natural, 100% cotton, hypoallergenic, dermatologist tested, BPA-free, food-grade, medically approved (معتمد طبياً), safe for newborns, authorized distributor, made in X.

Known unverified claims in the current frontend are listed in the brand guide's claims audit; remove or substantiate them when touching those files.

## In the frontend UI (both tracks share these rules)

- Copy in components, metadata (`title`, `description`, Open Graph) and structured data follows the same claim rules. The root metadata in `frontend/src/app/layout.tsx` currently says "قطن 100% طبيعي" ("100% natural cotton"): remove or substantiate it when touching that file.
- Never show placeholder prices, ratings or review counts as real (`ProductCard` defaults `rating = 5`; pass real data or hide it). Prices, availability and badges like "best seller" come from data.
- Badges and labels (`Badge`) state facts from data only ("new", "limited" only if the API says so).
- Safety and age information is never visually hidden behind "read more" on mobile when it affects suitability.
- Inclusive wording: breastfeeding items are optional and described neutrally; never assume family situation.
- Arabic copy: warm Egyptian Arabic for marketing, clear Modern Standard Arabic for safety, care and legal text; English product names marked `lang="en"`.

## Review output

For each piece of copy: claims found → evidence or "unsupported → remove/verify"; tone issues; missing safety info; translation issues.
