---
title: Documentation index
owner: DAFA Engineering
status: draft
last_verified: 2026-12-04
tags: [index]
related: [../CLAUDE.md, ../backend/CLAUDE.md, ../frontend/CLAUDE.md]
---

# DAFA documentation

Start here. Agents and contributors read the root [`CLAUDE.md`](../CLAUDE.md), then the track's `CLAUDE.md` ([backend](../backend/CLAUDE.md) or [frontend](../frontend/CLAUDE.md)), then the docs below for the area they touch. Docs are classified loosely with Diátaxis (explanation, reference, how-to). Backend and frontend docs mirror each other.

## Product (shared)

| Doc | What it answers |
|---|---|
| [product/brand-guide.md](product/brand-guide.md) | Brand positioning, principles, current design tokens, pending brand inputs, claims audit |
| [product/product-vision.md](product/product-vision.md) | Why DAFA exists, who it serves, what success looks like |
| [product/product-requirements.md](product/product-requirements.md) | Capabilities, roles, scope status and the **open decisions log** |
| [product/catalog-taxonomy.md](product/catalog-taxonomy.md) | Collections, candidate products, product data fields |
| [product/age-stage-guidelines.md](product/age-stage-guidelines.md) | Age-stage filters and safety rules |
| [product/gift-box-strategy.md](product/gift-box-strategy.md) | Curated boxes, personalization, order snapshots, Build Your Own Box |

### Storefront UX (frontend view of the product)

| Doc | What it answers |
|---|---|
| [product/brand-experience.md](product/brand-experience.md) | How the brand shows up in the UI; do and don't |
| [product/storefront-requirements.md](product/storefront-requirements.md) | Capabilities mapped to screens, current state, frontend open questions |
| [product/collections-and-catalog-ux.md](product/collections-and-catalog-ux.md) | Browsing, listing, sort, pagination, product detail |
| [product/age-stage-filtering.md](product/age-stage-filtering.md) | Age filter behavior on mobile and desktop, URL state, wording |
| [product/gift-box-experience.md](product/gift-box-experience.md) | Box page sections, personalization, add to cart, cart/checkout handoff |

## System architecture (shared)

| Doc | What it answers |
|---|---|
| [architecture/system-design.md](architecture/system-design.md) | Requirements, capacity estimates, API URLs, initial data model, target architecture, bottlenecks and DevOps |
| [architecture/nfrs.md](architecture/nfrs.md) | Non-functional requirements with launch and 10x targets and current status |
| [architecture/slo-targets.md](architecture/slo-targets.md) | SLOs, error budgets, alerts, budget policy, peak-period plan |
| [architecture/system-overview.md](architecture/system-overview.md) | The two apps, stack, runtime dependencies, request flow |
| [architecture/api-design.md](architecture/api-design.md) | API contract: endpoints, envelope, errors, pagination/filtering, idempotency, auth |

## Backend track

| Doc | What it answers |
|---|---|
| [backend/backend-overview.md](backend/backend-overview.md) | Stack, architecture, workflow, quality links |
| [backend/existing-folder-structure.md](backend/existing-folder-structure.md) | Folder map and responsibilities |
| [architecture/modular-monolith.md](architecture/modular-monolith.md) | Architecture style and rules |
| [architecture/module-boundaries.md](architecture/module-boundaries.md) | Module map, ownership, dependency rules, module layout |
| [architecture/data-model.md](architecture/data-model.md) | Tables, DB conventions, money/time/snapshot rules |
| [backend/README.md](backend/README.md) | Module docs index and template (one doc per backend module) |
| [backend/authentication/identity-and-access.md](backend/authentication/identity-and-access.md) | Identity & Access module |
| [backend/customer-profiles/customer-profiles.md](backend/customer-profiles/customer-profiles.md) | Customer Profiles module |
| [quality/backend-testing-strategy.md](quality/backend-testing-strategy.md) | Jest unit and Supertest integration tests |
| [quality/backend-quality-gates.md](quality/backend-quality-gates.md) | Definition of done for backend changes |
| [operations/backend-quickstart.md](operations/backend-quickstart.md) | Setup, env variables, migrations, seeding, checks |

## Frontend track

| Doc | What it answers |
|---|---|
| [frontend/frontend-overview.md](frontend/frontend-overview.md) | Stack, architecture, feature areas, workflow, known issues |
| [frontend/existing-folder-structure.md](frontend/existing-folder-structure.md) | Folder map, canonical vs legacy locations, aliases |
| [frontend/nextjs-routing-and-rendering.md](frontend/nextjs-routing-and-rendering.md) | Routes, layouts, rendering modes, server/client components |
| [frontend/typescript-standards.md](frontend/typescript-standards.md) | Compiler settings and type conventions |
| [frontend/component-and-design-system.md](frontend/component-and-design-system.md) | Tokens, shared components, patterns, styling rules |
| [frontend/data-fetching-and-api-integration.md](frontend/data-fetching-and-api-integration.md) | Integration conventions against the API contract |
| [frontend/state-and-forms.md](frontend/state-and-forms.md) | State placement, forms, cart and checkout behavior |
| [frontend/accessibility.md](frontend/accessibility.md) | WCAG target, what exists, gaps, requirements |
| [frontend/localization-and-rtl.md](frontend/localization-and-rtl.md) | Arabic RTL rules, numbers, currency, English plan |
| [frontend/seo.md](frontend/seo.md) | Metadata, canonicals, structured data, sitemap |
| [frontend/performance.md](frontend/performance.md) | Core Web Vitals targets, evidence, practices |
| [frontend/image-guidelines.md](frontend/image-guidelines.md) | Image rendering, alt text, storage |
| [frontend/frontend-security.md](frontend/frontend-security.md) | Auth, XSS, env exposure, storage, privacy |
| [quality/frontend-testing-strategy.md](quality/frontend-testing-strategy.md) | Vitest, Testing Library, Playwright, journeys |
| [quality/frontend-quality-gates.md](quality/frontend-quality-gates.md) | Definition of done for frontend changes |
| [quality/accessibility-checklist.md](quality/accessibility-checklist.md) | WCAG 2.1 AA checklist per page/component |
| [operations/frontend-quickstart.md](operations/frontend-quickstart.md) | Setup and checks |
| [operations/deployment-and-environments.md](operations/deployment-and-environments.md) | Docker dev/prod stack, production deployment, backups and restore |

## Feature specs

Feature specifications live in `docs-hub/specs/<feature>.md` (shared part + Backend part + Frontend part), written by `/construct-spec` and approved by the project owner before `/develop-backend` or `/develop-frontend`.

| Spec | Status |
|---|---|
| [specs/authentication.md](specs/authentication.md) | Approved 2026-12-04; backend in progress |
| [specs/dockerization.md](specs/dockerization.md) | Approved 2026-12-04; backend phase built and verified (AC1-AC10); frontend phase pending |

## Decisions

| ADR | Track | Status |
|---|---|---|
| [adr/0001-modular-monolith.md](adr/0001-modular-monolith.md) | Backend | Accepted |
| [adr/0002-cash-on-delivery-first.md](adr/0002-cash-on-delivery-first.md) | System | Accepted |
| [adr/0003-delivery-zones-manual-fulfillment.md](adr/0003-delivery-zones-manual-fulfillment.md) | System | Accepted |
| [adr/0004-sku-level-stock.md](adr/0004-sku-level-stock.md) | Backend | Accepted |
| [adr/0005-box-fixed-price-derived-stock.md](adr/0005-box-fixed-price-derived-stock.md) | System | Accepted |
| [adr/0006-guest-checkout.md](adr/0006-guest-checkout.md) | System | Accepted |
| [adr/0007-hosting-and-media-storage.md](adr/0007-hosting-and-media-storage.md) | System | Accepted |
| [adr/0008-bilingual-content-and-custom-box-later.md](adr/0008-bilingual-content-and-custom-box-later.md) | System | Accepted |
| [adr/0009-preserve-existing-frontend-structure.md](adr/0009-preserve-existing-frontend-structure.md) | Frontend | Accepted |
| [adr/0010-nextjs-rendering-conventions.md](adr/0010-nextjs-rendering-conventions.md) | Frontend | Accepted |
| [adr/0011-mirrored-ai-workflow-and-frontend-testing.md](adr/0011-mirrored-ai-workflow-and-frontend-testing.md) | Both | Accepted |
| [adr/0012-launch-scope-and-frontend-cleanup.md](adr/0012-launch-scope-and-frontend-cleanup.md) | Both | Accepted |
| [adr/0013-rotating-refresh-tokens.md](adr/0013-rotating-refresh-tokens.md) | Backend | Accepted |
| [adr/0014-container-setup.md](adr/0014-container-setup.md) | System | Accepted |
| [adr/0015-frontend-data-layer-and-api-proxy.md](adr/0015-frontend-data-layer-and-api-proxy.md) | Frontend | Accepted |

## Conventions for docs

- Frontmatter: `title`, `owner`, `status` (`draft` | `approved` | `deprecated`), `last_verified` (date checked against the code), `tags`, `related`.
- Docs describe what the code does today and label planned work as **planned** or **pending decision**. Never document a contract that contradicts the implementation.
- Every backend module has a doc in `docs-hub/backend/<module>/<module>.md` using the template in [backend/README.md](backend/README.md), created when the module is approved and updated with every change to it.
- Record decisions as new ADRs (`adr/NNNN-title.md`); never rewrite an accepted ADR, supersede it.
