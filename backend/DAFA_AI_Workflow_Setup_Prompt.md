# DAFA — AI Workflow Setup Prompt

## Purpose

Initialize a production-minded AI-assisted engineering workflow for the existing Little Treasures project. This is a documentation and AI-workflow task only. Do not implement application features yet.

## Critical architecture decision

Use a **modular monolith**:

* One deployable backend application.
* One primary database initially.
* Business modules with explicit ownership and boundaries.
* No microservices, service spokes, service hub, service-to-service authentication, or distributed architecture.
* Preserve my existing frontend and backend folder structures. Inspect them before proposing any changes. Do not replace or reorganize them.

## Instructions to Claude Code

I already have frontend and backend folder structures. Your first task is to inspect the actual project and understand its existing stack and conventions.

**Do not create or modify files until you have completed the inspection, proposed a plan, and received my approval.**

Rules:

1. Inspect both frontend and backend, package manifests, source, tests, configuration, existing docs, and Claude Code files.
2. Detect the actual languages, frameworks, versions, database, data access layer, package manager, test tools, and deployment setup. Do not assume a stack.
3. Preserve existing folder structures and coding conventions unless I explicitly approve a change.
4. Do not implement products, authentication, cart, checkout, admin screens, or any application feature during this setup.
5. Do not install dependencies or external skills without explaining why they are needed and receiving approval.
6. Ask one focused question at a time when a missing business decision materially affects the design.
7. Keep instructions specific to the actual repository, not generic templates.
8. Use parallel agents only for genuinely independent research or review.
9. Do not commit, push, deploy, or run destructive commands unless explicitly requested.

\---

# 1\. Brand and business context

**Brand:** DAFA Brand

**Concept:** A premium online brand offering thoughtfully curated baby and mother essentials, beautifully packaged as ready-made gift boxes and individual products.

**Positioning:** Premium, elegant, trustworthy, thoughtful, gift-worthy, and practical. Luxury presentation must never compromise product safety, usefulness, or transparent product information.

**Initial market:** Egypt, initially Obour City,The fifth settlement, Madenity,Rehab ,6th octobor and Sheikh Zayed with potential expansion to other Egyptian cities.

**Target customers:**

* Parents shopping for their own babies.
* Family and friends buying newborn and baby gifts.
* Customers buying gifts for mothers before or after childbirth.
* Customers looking for premium, coordinated, age-appropriate baby essentials.

**Price positioning:** Target premium gift-box price range is approximately EGP 5,000–8,000. This is a planning reference, not a hardcoded price or a promise for every box.

**Brand principles:**

* Premium presentation and packaging.
* Carefully curated products, not random bundles.
* Clear product details, materials, dimensions, age suitability, and care instructions.
* Authenticity and supplier traceability for branded products.
* Safety and age suitability take priority over appearance.
* Arabic and English product naming where useful.
* Elegant, fast, mobile-friendly shopping experience.
* Personalization and gift messaging as differentiators.

Do not invent logo files, brand colors, hex codes, fonts, or final design tokens. Inspect existing brand assets. If missing, document them as pending inputs and use temporary tokens only when clearly labeled.

\---

# 2\. Confirmed catalog context

These are the agreed collections and candidate products. This is a starting catalog, not a confirmed inventory or supplier list.

## The First Days — Newborn Welcome (mainly 0–3 months)

* Muslin swaddle.
* Hooded bath towel.
* Burp cloths.
* Newborn cotton romper.
* Baby feeding bottle.
* Baby pacifier.
* Baby grooming set.
* Baby skincare set.
* Keepsake box.
* Personalized name card.

Candidate brands previously considered: aden + anais, Liewood, Petit Bateau, Philips Avent, BIBS, Frida Baby, Mustela, plus premium Egyptian alternatives. These are not confirmed suppliers or proof of local availability.

## The Daily Ritual — Everyday Care (0–24 months, product-specific)

* Portable changing mat.
* Diaper caddy.
* Wet/dry bag.
* Baby cleansing gel.
* Baby lotion.
* Baby wipes.
* Cotton washcloths.
* Baby hair brush and comb.
* Baby nail care set.
* Diaper rash cream.
* Changing pouch.
* Hooded towel.

## The Mom Edit — Mother Essentials

* Premium cotton robe.
* Insulated tumbler.
* Motherhood journal.
* Mom toiletry pouch.
* Satin sleep mask.
* Hand cream.
* Nursing pads (optional).
* Nipple care balm (optional).
* Breast milk storage bags (optional).
* Nursing cover (optional).
* Breast pump (special add-on or separate product, not automatically included).

Never assume every mother breastfeeds or needs breastfeeding products. These items must be optional and clearly described.

## The Little Foodie — Feeding \& Weaning (6–24 months, readiness-dependent)

* Silicone suction plate.
* Silicone bowl.
* Baby feeding spoons.
* Training cup.
* Straw cup.
* Silicone bib.
* Sleeved bib.
* Food storage containers.
* Snack container.
* Toddler cutlery set.
* Silicone placemat.
* Food-grade freezer tray.

Candidate brands: Mushie, b.box, Munchkin, Done by Deer, and suitable alternatives.

## The Little Memories — Memories, Play \& Development (0–24 months)

* Baby memory book.
* Milestone cards.
* Wooden keepsake box.
* Baby photo frame.
* Personalized name plaque.
* High-contrast cards.
* Soft fabric book.
* Baby teether.
* Sensory toy.
* Stacking cups.
* Shape sorter.
* Large building blocks.
* Interactive board book.
* Toddler puzzle.
* Chunky crayons.

Candidate brands: Pearhead, Manhattan Toy, Done by Deer, Fisher-Price, Infantino, LEGO DUPLO, Usborne, Melissa \& Doug, and suitable alternatives.

## Complementary products

* Bottle cleaning brush.
* Bottle drying rack.
* Pacifier case.
* Extra burp cloths.
* Baby diaper bag.
* Complete feeding set.

A product may be sold individually, included in selected boxes, or offered as an add-on.

## Product data model considerations

Support relevant fields such as:

* Product ID / SKU, Arabic name, English name, slug.
* Short and full descriptions.
* Collection, category, brand, manufacturer.
* Product images and alt text.
* Material, composition, color, variant, dimensions, and weight.
* Minimum and maximum recommended age.
* Safety warnings, usage instructions, and care instructions.
* Country of origin when verified.
* Supplier and sourcing details.
* Authenticity / documentation status where relevant.
* Cost, selling price, currency, stock, and availability.
* Publication status and whether the product can be included in boxes.

Do not make every field mandatory for every product. Distinguish unknown information from empty values. Never invent product specifications, certifications, suppliers, prices, stock, or availability.

\---

# 3\. Age-stage model

The agreed commercial age filters are:

|Stage|Age range|
|-|-|
|Newborn|0–3 months|
|Early Infancy|3–6 months|
|Weaning Stage|6–9 months|
|Growing Baby|9–12 months|
|Little Explorer|12–18 months|
|Toddler|18–24 months|

These are merchandising filters, not medical or developmental guarantees.

Rules:

* A product may be suitable for multiple stages.
* Follow the specific manufacturer's age guidance and warnings.
* Feeding readiness is not determined by age alone.
* Check toys for small parts, choking hazards, material safety, and manufacturer age ratings.
* Do not market loose blankets, pillows, plush toys, or other soft objects as safe infant sleep products.
* Age filters must never override product-specific safety restrictions.

\---

# 4\. Shopping and gift-box capabilities

The platform must be designed to support individual products and curated gift boxes.

## Curated boxes

Document support for:

* Ready-made box collections.
* Box title, slug, description, images, category, occasion, and intended age stages.
* Included products and quantities.
* Optional product choices, only if enabled.
* Personalization such as baby's name, gift message, card, and packaging.
* Box price, availability, and publication status.
* Relationships between a box and its component products.

An order must preserve a snapshot of the box contents, selected variants, personalization, and prices at purchase time. Later catalog edits must not silently change existing orders.

## Build Your Own Box

Treat this as a proposed feature, not an assumed MVP requirement. If approved, specify:

* Eligible products.
* Age compatibility.
* Minimum and maximum item counts.
* Pricing calculation.
* Inventory reservation.
* Unavailable-item behavior.
* Personalization and packaging rules.

Never allow an age-inappropriate or unavailable item to be added to a custom box.

## Storefront capabilities to evaluate

* Homepage and collection browsing.
* Product listing and details.
* Search, sorting, filters, and pagination.
* Age, collection, category, occasion, brand, and price filters.
* Curated box details and optional customization.
* Cart and cart persistence.
* Checkout.
* Customer profile and Egyptian delivery addresses.
* Delivery fees and service areas.
* Order placement, confirmation, history, and status tracking.
* Gift messages.
* Promotions/coupons if approved.
* Contact, FAQ, shipping, returns, privacy, and terms pages.

Do not assume a payment provider, shipping provider, tax rules, or return policy. Record these as decisions requiring confirmation.

\---

# 5\. Users and permissions

Evaluate the smallest useful role model:

* **Guest:** browse public products and boxes; use a temporary cart if supported.
* **Customer:** manage own profile, addresses, cart, and orders.
* **Administrator:** manage catalog, collections, boxes, orders, inventory, and store content.
* **Catalog manager / Order manager:** introduce separate roles only if there is a real operational need.

Authorization must be enforced by the backend, not merely by hiding frontend controls. Customers must never access another customer's private data or orders.

\---

# 6\. Modular monolith architecture

The backend is one deployable modular monolith, not microservices.

## Principles

* One backend application and one deployment unit initially.
* One primary relational database unless the existing project proves otherwise and I approve a change.
* Business-focused modules with explicit data ownership.
* Public module interfaces; implementation details remain private.
* Cross-module use cases go through application services or module APIs.
* Avoid circular dependencies and unrestricted cross-module table access.
* Keep shared code small and genuinely cross-cutting.
* Use database transactions for atomic operations within the monolith.
* No message broker, distributed transactions, service discovery, service mesh, or service-to-service authentication by default.
* Consider background jobs or an outbox only when a real reliability or business requirement justifies them.

## Candidate backend modules

These are conceptual boundaries. Map them onto the existing backend structure only after inspection. Do not create all of them automatically.

1. **Identity \& Access:** registration, login, sessions, roles, permissions.
2. **Customer Profiles:** customer information and saved delivery addresses.
3. **Catalog:** products, variants, brands, categories, age suitability, media.
4. **Collections:** curated collections and merchandising groupings.
5. **Gift Boxes:** box definitions, box contents, personalization, custom-box rules if approved.
6. **Inventory:** stock, adjustments, reservations, low-stock visibility.
7. **Suppliers \& Procurement:** supplier records and sourcing details if required.
8. **Cart:** cart items, quantities, box selections, price calculation.
9. **Pricing \& Promotions:** pricing, discounts, coupon validation if approved.
10. **Orders:** order placement, immutable line snapshots, lifecycle, cancellation rules.
11. **Payments:** payment-provider integration only after provider and scope are decided.
12. **Shipping \& Fulfillment:** Egyptian addresses, delivery options, fees, tracking.
13. **Notifications:** email or other channels after provider decisions.
14. **Content \& Store Settings:** FAQs, policies, homepage content, configuration.
15. **Admin Operations:** admin use cases without duplicating domain ownership.
16. **Audit \& Activity:** important administrative and business actions.

For each approved module document:

* Purpose and scope.
* Data and entities it owns.
* Use cases / application services.
* Public interface.
* Dependencies.
* Business invariants.
* Authorization and validation.
* Side effects, only where justified.
* Tests required.
* API endpoints owned.

A module must not directly modify another module's tables or bypass its business rules. Logical ownership applies even when modules share one database.

## Data and transaction rules

* Use database constraints for enforceable invariants.
* Use transactions for order placement and inventory operations that must be atomic.
* Prevent overselling under concurrent requests.
* Define stock reservation and release behavior.
* Use precise decimal or integer minor-unit money representation; never floating-point financial arithmetic.
* Store timestamps consistently, preferably UTC.
* Preserve order-time snapshots of product name, SKU, variant, unit price, quantity, discounts, and box contents.
* Use migrations for schema changes.
* Apply soft deletion only where justified.
* Audit sensitive administrative changes and order status transitions.

\---

# 7\. Frontend architecture

Inspect and preserve the existing frontend structure. Document the real implementation for:

* Routing and page composition.
* Feature/domain organization.
* Shared components and design system.
* Data fetching and caching.
* Form handling and validation.
* Client state versus server state.
* API client and error handling.
* Authentication-aware UI.
* Responsive behavior.
* Image optimization.
* Accessibility.
* Arabic/English localization and RTL if both languages are supported.
* Testing strategy.

The storefront should express the premium Little Treasures brand while remaining fast, accessible, usable, and mobile-first. Do not install a new UI framework or state library without evidence of a real need.

\---

# 8\. Backend and API standards

Inspect and document the actual backend:

* Runtime, framework, module structure.
* Request lifecycle and validation.
* Authentication and authorization.
* Error handling and logging.
* Database access and migrations.
* Image/file storage.
* Background processing, if present.
* Testing and deployment.

API rules:

* Consistent naming and response conventions.
* Validate untrusted input at the boundary.
* Enforce authorization on every protected operation.
* Predictable errors without leaking stack traces or secrets.
* Paginate collection endpoints.
* Avoid N+1 queries.
* Do not expose internal database models as public API contracts.
* Use idempotency for sensitive operations where duplicate requests are dangerous.
* Validate uploaded file types, sizes, and access.
* Keep frontend/backend contracts synchronized where practical.

Use OpenAPI only if appropriate for the detected stack and existing workflow. Do not create contracts that contradict implementation.

\---

# 9\. Security, privacy, and product trust

Document and enforce:

* Secure password hashing if passwords are managed by the application.
* Secure session/token handling for the actual architecture.
* Role and resource-ownership authorization.
* Rate limiting for authentication and abuse-prone endpoints.
* Server-side validation.
* Protection against common web vulnerabilities.
* Safe file uploads and controlled access to private files.
* Secrets outside source control.
* No sensitive data in logs.
* Audit important admin actions, stock adjustments, and order transitions.
* Customer data minimization and appropriate retention.
* No real customer data in test fixtures or seed data.

Never claim a product is authentic, certified, organic, hypoallergenic, BPA-free, or available from an authorized distributor without verified evidence. Preserve manufacturer age guidance and safety warnings as structured information. AI-generated product descriptions must not create misleading safety claims.

\---

# 10\. AI-assisted content boundaries

AI may assist with:

* Drafting descriptions from verified product specifications.
* Arabic/English translation.
* Suggesting category and age tags for human review.
* SEO metadata drafts.
* Summarizing supplier catalogs.
* Suggesting box combinations from approved products.
* Drafting support responses from approved policies.
* Identifying missing catalog data.

AI must not:

* Invent specifications, materials, dimensions, certifications, safety claims, stock, prices, suppliers, or delivery promises.
* Publish product content without human approval.
* Override age restrictions or safety warnings.
* Promise medical, developmental, or health benefits.
* Make final refund/cancellation decisions without an approved policy and oversight.
* Expose customer personal data to unapproved model providers.

Preserve source references for AI-generated product content and mark it as draft until approved.

\---

# 11\. Important workflows to document

For each workflow, record actor, preconditions, success path, failure paths, business rules, data changes, authorization, side effects, and tests.

1. Admin creates and publishes a product.
2. Admin creates a collection.
3. Admin creates a curated gift box.
4. Customer browses by age stage and collection.
5. Customer views product details and safety information.
6. Customer adds a product to cart.
7. Customer adds a curated box to cart.
8. Customer personalizes a gift box.
9. Customer builds a custom box, only if approved.
10. Customer checks out.
11. Backend validates current price and stock.
12. Inventory is reserved or deducted according to the approved policy.
13. Admin processes and fulfills an order.
14. Customer receives order updates.
15. Admin handles cancellation, return, or refund according to approved policies.
16. Admin adjusts stock with a reason.
17. Admin manages suppliers and replenishment if included.

\---

# 12\. AI workflow files to create after approval

Adapt paths to the actual existing repositories. Do not force a new root structure.

## A. Project instructions

Create or update `CLAUDE.md` with:

* Brand and product context.
* Actual frontend/backend paths and stack.
* Modular monolith rule.
* Existing structures that must be preserved.
* Module-boundary rules.
* Real coding conventions.
* Actual test and verification commands.
* Documentation lookup order.
* Security, privacy, and product-safety rules.
* Workflow commands, approval gates, and definition of done.

If frontend and backend are separate repositories, create tailored instructions in each repository and a small shared guide only if a real shared location exists. Do not invent a monorepo.

## B. Agents

Create focused agents in the correct Claude Code location, after inspecting the installed Claude Code conventions:

1. `flow-spec-author` — turns approved requirements into implementation-ready specs.
2. `flow-frontend-developer` — frontend work within the existing architecture.
3. `flow-backend-developer` — backend work within the modular monolith.
4. `flow-test-author` — derives tests from business rules and acceptance criteria.
5. `flow-qa-runner` — runs checks and reports reproducible failures.
6. `flow-code-reviewer` — correctness, security, architecture, accessibility, maintainability.
7. `flow-docs-updater` — updates docs, contracts, and ADRs.
8. `flow-product-catalog-reviewer` — catalog completeness, age suitability, unsupported claims.
9. `flow-commerce-reviewer` — cart, pricing, inventory, orders, checkout invariants.

Avoid overlapping agents. Every agent must read project instructions and relevant docs before acting.

## C. Commands

Create reusable commands compatible with the installed Claude Code version:

1. `/brainstorm`
2. `/system-design`
3. `/construct-spec`
4. `/develop`
5. `/write-tests`
6. `/manual-qa`
7. `/review-code`
8. `/update-docs`
9. `/develop-feature-e2e`

Every command must define scope, inputs, outputs, relevant docs to read, approval gates, and verification. Commands must not edit unrelated files or claim checks passed unless actually executed.

## D. Project-specific skills

Create only skills that encode repeatable project knowledge:

* `modular-monolith-boundaries`
* `product-catalog-management`
* `baby-product-safety-review`
* `gift-box-composition`
* `inventory-consistency`
* `pricing-and-money`
* `order-lifecycle`
* `api-contract-discipline`
* `write-migration` adapted to the actual database tooling
* `security-and-authorization`
* `testing-strategy`
* `brand-content-integrity`

Inspect available skills and installed tooling before installing external skills. Pin versions/hashes where supported. Do not install skills that conflict with the actual stack. Do not install microservices guidance as a project architecture instruction.

## E. Settings

Inspect existing Claude Code settings before changing them. Preserve existing permissions and hooks unless a change is necessary and approved. Use least privilege. Never put secrets in settings.

\---

# 13\. Documentation structure

This is a target content map, not permission to reorganize source folders. Adapt it to existing documentation conventions.

```text
docs/
  INDEX.md
  product/
    brand-guide.md
    product-vision.md
    business-model.md
    personas-and-journeys.md
    product-requirements.md
    catalog-taxonomy.md
    age-stage-guidelines.md
    gift-box-strategy.md
    commerce-policies.md
  architecture/
    system-overview.md
    modular-monolith.md
    module-boundaries.md
    frontend-architecture.md
    backend-architecture.md
    data-model.md
    api-design.md
    security-and-privacy.md
    integrations.md
    deployment-and-environments.md
  modules/
    README.md
  workflows/
    product-publishing.md
    box-management.md
    cart-and-checkout.md
    inventory-management.md
    order-fulfillment.md
    returns-and-cancellations.md
  quality/
    testing-strategy.md
    quality-gates.md
    observability.md
    security-checklist.md
  operations/
    quickstart.md
    runbook.md
    environment-variables.md
  adr/
    0001-modular-monolith.md
```

Do not pre-create empty docs for every possible module. Create module-specific docs when modules are approved and scoped.

Suggested frontmatter:

```yaml
---
title: Document title
owner: Little Treasures Engineering
status: draft
last\_verified: YYYY-MM-DD
tags: \[]
related: \[]
---
```

Use Diátaxis as a classification lens, not a mandatory folder tree.

Required core docs:

* `docs/INDEX.md`
* `docs/product/brand-guide.md`
* `docs/product/product-vision.md`
* `docs/product/product-requirements.md`
* `docs/product/catalog-taxonomy.md`
* `docs/product/age-stage-guidelines.md`
* `docs/product/gift-box-strategy.md`
* `docs/architecture/system-overview.md`
* `docs/architecture/modular-monolith.md`
* `docs/architecture/module-boundaries.md`
* `docs/architecture/data-model.md`
* `docs/architecture/api-design.md`
* `docs/quality/testing-strategy.md`
* `docs/operations/quickstart.md`
* `docs/adr/0001-modular-monolith.md`

\---

# 14\. Business rules and risks that require explicit decisions

## Product and age suitability

* Follow manufacturer age guidance.
* Commercial age filters are not developmental guarantees.
* Feeding readiness is not determined by age alone.
* Toy safety and choking warnings must be accurate.
* Never market loose bedding or plush items as safe infant sleep products.
* Never invent safety, health, material, or certification claims.

## Inventory

* Decide whether stock is tracked per SKU, variant, or product.
* Define when stock is reserved and released.
* Prevent overselling under concurrency.
* Record manual stock adjustments with actor, reason, and timestamp.
* Decide how box stock is calculated from component stock.
* Define what happens when a box component becomes unavailable.

## Pricing

* Use precise monetary arithmetic.
* Decide whether box price is independent or calculated from component prices.
* Define discount stacking.
* Preserve order-time price snapshots.
* Never trust a client-submitted total; calculate on the backend.

## Orders and payments

* Define valid order status transitions.
* Prevent duplicate order creation on retries.
* Define payment states only after choosing a provider.
* A failed external payment must not leave stock reserved forever.
* Authenticate and make provider webhooks idempotent.
* Do not assume a payment gateway or shipping provider.

## Personalization

* Validate allowed characters and message length.
* Store exact personalization in the order snapshot.
* Return/cancellation policy for personalized products requires an approved business/legal decision.
* Protect private gift messages and customer data.

\---

# 15\. Interactive system-design command

`/system-design` must be interactive and inline:

1. Read `CLAUDE.md` and relevant docs.
2. Inspect existing implementation before proposing changes.
3. Ask one focused question at a time.
4. Present 2–3 options where a real decision exists.
5. Explain trade-offs: complexity, cost, maintainability, performance, security, business impact.
6. Recommend one option and explain why.
7. Wait for my decision.
8. Record approved decisions in an ADR.
9. Update architecture documentation.
10. Do not implement features during system design.

Topics include module boundaries, catalog and box modeling, stock and box component inventory, cart persistence, checkout consistency, payment/shipping integrations, image storage, notifications, localization, SEO, caching, and admin permissions.

Do not propose microservices as the default. A future change requires evidence and explicit approval.

\---

# 16\. Standard development lifecycle

Use:

`/brainstorm` → `/construct-spec` → approval → `/develop` → `/write-tests` → `/manual-qa` → `/review-code` → `/update-docs`

A feature specification must include:

* Problem and business value.
* Actors and user stories.
* Scope and non-goals.
* UX behavior and states.
* Business rules and invariants.
* Data changes.
* API changes.
* Frontend changes.
* Backend module ownership.
* Authorization and privacy.
* Errors and edge cases.
* Acceptance criteria.
* Test plan.
* Documentation updates.
* Assumptions and open questions.

Definition of done:

* Matches approved specification.
* Respects existing frontend/backend structures.
* Respects modular monolith boundaries.
* Includes validation and authorization.
* Relevant tests pass.
* Relevant lint, typecheck, build, and test commands pass.
* UI work considers accessibility and responsive behavior.
* Product facts and safety claims are verified.
* API contracts and docs are updated.
* No secrets or sensitive customer data are exposed.
* Final report lists changed files, checks executed, results, and known limitations.

\---

# 17\. Review and parallelism

For substantial code reviews, independent reviewers may inspect:

* Correctness and business rules.
* Security and authorization.
* Modular monolith boundaries and coupling.
* Data integrity, inventory, and pricing.
* Frontend UX, accessibility, responsiveness.
* API compatibility and test coverage.

The orchestrator must verify findings against actual code. Do not report speculation as a confirmed defect.

Parallel implementation is allowed only after interfaces and module responsibilities are agreed. Do not parallelize tasks that edit the same files or depend on unresolved decisions. The main agent owns integration and final verification.

\---

# 18\. Initial inspection and approval gate

Before creating files, inspect and report:

1. Actual repository root(s); whether frontend/backend are separate repositories or directories.
2. Existing frontend folder tree and important files.
3. Existing backend folder tree and important files.
4. Actual languages, frameworks, versions, package managers, database, data access tools, and test tools.
5. Existing `CLAUDE.md`, `.claude/`, agents, commands, skills, docs, and settings.
6. Existing API conventions and frontend/backend communication.
7. Existing authentication, file storage, deployment, and environment configuration.
8. Existing patterns that must be preserved.
9. Architectural risks or inconsistencies, with evidence.
10. Missing business decisions that block accurate documentation.

Then propose:

* Exact files to create/update and their locations.
* Modular monolith module map based on the real codebase.
* Documentation structure adapted to existing repositories.
* Agent, command, and skill list.
* External skills worth installing and why.
* Phased execution plan.

**Stop and wait for my approval. Do not create or modify files before approval.**

\---

# 19\. Execution and verification after approval

After approval:

1. Create only the agreed documentation and AI-workflow files.
2. Preserve all application source and existing folder structures.
3. Do not implement application features.
4. Ensure every instruction refers to real paths and commands.
5. Ensure docs link to one another and `docs/INDEX.md` is accurate.
6. Ensure no microservices or hub-and-spoke assumptions remain.
7. Record the approved modular monolith decision in an ADR.
8. Validate Markdown/frontmatter and links where tooling exists.
9. Validate JSON settings.
10. Validate OpenAPI only if approved and created.
11. Run relevant documentation/configuration checks.
12. Report created/updated files, preserved structures, skills installed or skipped, checks and actual results, pending decisions, and confirm no application features were implemented.

## Final instruction

Act as a senior product-minded software architect and AI workflow engineer. The goal is not to create the largest possible set of files. The goal is a clear, strict, maintainable, brand-aware AI engineering workflow for Little Treasures.

**Start by inspecting the existing frontend and backend. Present findings and a proposed plan. Ask for approval. Do not generate files or application code until I approve.**

