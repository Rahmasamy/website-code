# DAFA — Frontend AI Workflow Setup Prompt

## Next.js + TypeScript | Preserve the Existing Folder Structure

## Purpose

Set up a practical, production-minded AI-assisted frontend engineering workflow for the existing **DAFA** project.

The frontend uses **Next.js and TypeScript**. The goal is to create project-specific AI workflow documentation, Claude Code instructions, agents, commands, and reusable skills that fit the actual codebase.

This is a frontend-only setup task. Do not build or modify application features as part of this setup.

## Non-negotiable rule: preserve the existing structure

I already have an existing frontend folder structure.

**Inspect it first and preserve it exactly. Do not reorganize, rename, move, flatten, replace, or regenerate existing folders or files.**

Do not impose a preferred structure such as `src/app`, `app/(store)`, `features/`, `components/`, `lib/`, `hooks/`, or any other convention unless that structure already exists or I explicitly approve a change.

Your instructions must adapt to the repository, not force the repository to adapt to a template.

**Do not create or modify files until you have inspected the project, presented your findings and proposed file plan, and received my approval.**

\---

# 1\. Instructions to Claude Code

Act as a senior frontend architect and AI workflow engineer experienced with Next.js, TypeScript, accessible commerce experiences, and maintainable frontend systems.

Start by inspecting the actual frontend repository.

Rules:

1. Inspect the repository root, the complete existing folder tree, important source files, package manifests, lockfiles, configuration, tests, assets, and existing documentation.
2. Confirm the actual Next.js version, React version, TypeScript version, rendering approach, router type, package manager, styling system, component library, state management, data-fetching tools, form tools, validation tools, test tools, linting, formatting, and build setup.
3. Determine whether the project uses the App Router, Pages Router, or a mixed/legacy setup. Do not assume.
4. Preserve all existing folder names, boundaries, file locations, naming conventions, import aliases, and architectural decisions unless I approve a change.
5. Do not generate a replacement frontend architecture or move code into a newly preferred structure.
6. Do not install dependencies, UI libraries, icon libraries, animation libraries, or external Claude skills without explaining the reason and receiving approval.
7. Do not invent existing components, hooks, services, routes, API endpoints, design tokens, or brand assets.
8. Do not implement storefront features during this documentation setup.
9. Ask one focused question at a time when a missing product or technical decision materially affects the workflow.
10. Keep all instructions grounded in the actual repository and its real scripts.
11. Use parallel agents only for genuinely independent inspection or review tasks.
12. Do not commit, push, deploy, delete, overwrite, or run destructive commands unless explicitly requested.
13. Do not edit `package.json`, lockfiles, `tsconfig.json`, Next.js configuration, lint configuration, or source code as part of this setup unless separately approved.
14. If frontend and backend are separate repositories, treat this prompt as frontend scope. Document API integration assumptions without modifying backend files.

\---

# 2\. Brand and product context

**Brand:** DAFA

**Business:** A premium online brand offering carefully curated baby and mother essentials, individual products, and beautifully presented gift boxes.

**Positioning:** Premium, elegant, trustworthy, thoughtful, gift-worthy, and practical.

**Initial market:** Egypt, initially Obour City and New Obour, with potential expansion to other Egyptian cities.

**Target audiences:**

* Parents shopping for their own babies.
* Family and friends buying newborn and baby gifts.
* Customers buying gifts for mothers before or after childbirth.
* Customers looking for coordinated, premium, age-appropriate baby essentials.

**Target gift-box price range:** Approximately EGP 5,000–8,000 as a planning reference. Do not hardcode this range or assume every box has this price.

**Brand experience principles:**

* Premium visual presentation without sacrificing usability.
* Product information must be clear and trustworthy.
* Age suitability and safety information must be visible where relevant.
* Product imagery should be high quality, optimized, and accurately associated with the product.
* Gift personalization should feel elegant and simple.
* Mobile shopping must be excellent, not merely responsive as an afterthought.
* Arabic and English product naming may be used where appropriate.
* If both Arabic and English storefronts are supported, RTL and LTR layouts must be considered deliberately.
* Avoid clutter, confusing navigation, unnecessary motion, and inaccessible visual treatments.

Do not invent the logo, brand color values, fonts, spacing scale, or final design system. Inspect existing assets and styles. If any brand inputs are missing, list them as pending decisions. Do not silently create a new brand identity.

\---

# 3\. Confirmed product collections

Treat this as business context for frontend documentation and UX. It is not permission to create product records or invent product details.

## The First Days — Newborn Welcome

Mainly 0–3 months:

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

## The Daily Ritual — Everyday Care

Product-specific suitability across 0–24 months:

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
* Nursing pads, optional.
* Nipple care balm, optional.
* Breast milk storage bags, optional.
* Nursing cover, optional.
* Breast pump, special add-on or separate product.

Never assume every mother breastfeeds or needs breastfeeding products. The interface must present these products as optional and avoid assumptions about the customer's circumstances.

## The Little Foodie — Feeding \& Weaning

Generally 6–24 months, subject to the child's readiness and product guidance:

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

## The Little Memories — Memories, Play \& Development

0–24 months, with product-specific age suitability:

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

These are candidate catalog items, not confirmed inventory, supplier relationships, certifications, or product specifications.

\---

# 4\. Age-stage model and storefront filtering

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

Frontend requirements to document:

* Age filters should be understandable and easy to use on mobile and desktop.
* A product may belong to more than one age stage.
* Product detail pages should display the available age guidance and relevant warnings supplied by verified product data.
* Age filters must not override manufacturer instructions or product-specific safety restrictions.
* Feeding readiness must not be presented as determined by age alone.
* Avoid unsupported health, developmental, or safety claims.
* Empty states should explain when no products match the selected filters.
* Filter state behavior should be consistent with the actual routing and URL strategy.
* Decide whether filters are represented in query parameters, route segments, or client state based on the existing application.

Potential storefront filters:

* Age stage.
* Collection.
* Product category.
* Brand.
* Price range.
* Occasion.
* Availability.
* Personalization options.

Do not implement filters until the API contract and product data shape are known.

\---

# 5\. Frontend architecture inspection

Inspect and document the architecture that already exists. Do not replace it.

## Next.js application structure

Identify:

* App Router or Pages Router.
* Route and layout conventions.
* Server Components and Client Components usage, if App Router is used.
* Server-side rendering, static generation, dynamic rendering, and caching patterns.
* Route handlers or API routes, if any.
* Middleware or proxy usage, if any.
* Metadata and SEO conventions.
* Error, loading, not-found, and global layout handling.
* Server Actions usage, if any.
* Existing route groups, nested layouts, and dynamic routes.

Document when server and client components should be used in this project, based on the actual Next.js version and current implementation.

Do not add `'use client'` by default. Keep client boundaries as small as practical and explain why browser interactivity requires them.

## TypeScript standards

Inspect `tsconfig.json` and current code conventions.

Document:

* Strictness settings.
* Type organization and ownership.
* API response and request types.
* Component prop types.
* Form input and validation types.
* Discriminated unions for meaningful UI states where appropriate.
* Avoidance of `any`, unsafe casts, and duplicated types.
* Type-only imports where appropriate.
* How shared types are handled without creating a dumping-ground folder.

Do not loosen TypeScript settings to make implementation easier. Do not duplicate backend domain models blindly in the frontend.

## Existing folder structure

Create a written map of the current folders and explain their actual responsibilities.

For every proposed new file, specify its exact location and why that location follows the existing conventions.

If a responsibility has no current home, present options and wait for approval rather than creating a new folder automatically.

\---

# 6\. UI system and brand implementation

Inspect existing design assets, global styles, CSS variables, Tailwind configuration, component library, fonts, and reusable components.

Document:

* Existing brand colors and semantic tokens.
* Typography and font loading.
* Spacing, sizing, radii, shadows, and borders.
* Buttons, inputs, selects, checkboxes, badges, dialogs, drawers, cards, and navigation patterns.
* Responsive breakpoints.
* Icon conventions.
* Image and media conventions.
* Motion and transition conventions.
* Focus, hover, active, disabled, and loading states.

Rules:

* Reuse existing components and tokens before creating new ones.
* Do not introduce a second component library without approval.
* Avoid one-off styling when an existing token or component is appropriate.
* Do not use color alone to communicate status.
* Maintain sufficient contrast and visible keyboard focus.
* Respect reduced-motion preferences.
* Use semantic HTML and accessible interaction patterns.
* Keep components cohesive; do not create giant components that combine unrelated concerns.
* Do not create abstractions for one-off UI without a demonstrated need.

For DAFA, the design should communicate premium quality through consistency, whitespace, imagery, typography, and thoughtful details—not excessive decoration.

\---

# 7\. Frontend feature boundaries

Map these capabilities onto the existing folder structure. These are product areas, not instructions to create folders with these exact names.

## Storefront

* Homepage and featured collections.
* Collection and category browsing.
* Product listing.
* Product details.
* Search, sort, filters, and pagination.
* Age-stage browsing.
* Brand browsing, if supported by catalog data.
* Responsive navigation and footer.

## Gift boxes

* Curated gift-box listing and details.
* Included products and quantities.
* Box imagery and descriptions.
* Age-stage suitability.
* Personalization options such as baby's name and gift message.
* Optional custom-box builder, only if approved.
* Clear distinction between included items and optional add-ons.

## Shopping

* Cart display and editing.
* Cart persistence according to the existing application strategy.
* Quantity and variant selection.
* Price breakdown.
* Checkout steps.
* Egyptian delivery address forms.
* Delivery method and fee display.
* Order confirmation.
* Customer order history and status display.

## Customer account

* Registration and login, according to the backend authentication contract.
* Profile.
* Saved addresses.
* Orders.
* Account security and session behavior.

## Admin experience

Only include admin screens if they are part of the approved frontend scope. Potential capabilities:

* Product and category management.
* Collections and gift-box management.
* Inventory visibility.
* Order management.
* Content management.
* Role-appropriate navigation.

Do not assume an admin dashboard is part of the initial release. Confirm its scope.

\---

# 8\. Frontend data and API integration

Inspect the existing API client, backend integration, environment variables, and contracts.

Document:

* API base URL configuration.
* Request and response conventions.
* Authentication/session handling.
* Error normalization.
* Loading and retry behavior.
* Pagination and filtering conventions.
* Data-fetching and caching strategy.
* Cache invalidation and revalidation approach.
* Runtime validation of external data, if used.
* File/image upload flow.
* API contract source of truth.

Rules:

* Do not invent endpoints or backend response fields.
* Do not hardcode secrets or private API credentials in frontend code.
* Never trust client-calculated totals, prices, discounts, or stock.
* The backend is authoritative for price, availability, permissions, and order validation.
* Avoid fetching the same data repeatedly without a reason.
* Avoid unnecessary client-side fetching when server-side data loading is more appropriate.
* Handle API failures with useful user-facing states.
* Distinguish empty data, loading, validation errors, authorization errors, and server failures.
* Do not expose stack traces or internal server details.
* Use generated API types only if the existing API workflow supports them.
* Keep frontend types aligned with approved API contracts.

If the backend is not yet available or its contract is incomplete, document assumptions as unresolved. Do not fabricate mock contracts and present them as real.

\---

# 9\. State, forms, and validation

Inspect the current libraries and patterns before recommending changes.

Document:

* Server state versus local UI state.
* URL state for filters and shareable navigation.
* Cart state and persistence.
* Authentication state.
* Form state and validation.
* Optimistic updates, only where safe.
* Error and success feedback.
* Modal, drawer, and navigation state.

For forms:

* Use the project's existing form and schema-validation tools.
* Validate on the client for usability and rely on the backend for authoritative validation.
* Provide field-level errors and accessible error summaries where appropriate.
* Preserve user input when recoverable errors occur.
* Prevent accidental duplicate submissions.
* Make pending, success, and failure states explicit.
* Do not put business-critical calculations only in the browser.

For cart and checkout:

* Display backend-confirmed pricing.
* Handle unavailable or changed products clearly.
* Do not assume that adding to cart reserves stock.
* Preserve personalization selections accurately.
* Explain delivery fees and order totals transparently.
* Prevent duplicate checkout submissions through the agreed API behavior.

\---

# 10\. Accessibility, responsive design, and localization

Accessibility is a quality requirement, not a final polish task.

Document and apply:

* Semantic landmarks and heading hierarchy.
* Keyboard navigation.
* Visible focus indicators.
* Accessible names and labels.
* Form error announcements.
* Dialog and drawer focus behavior.
* Alternative text for meaningful product images.
* Decorative image handling.
* Color contrast.
* Reduced motion.
* Touch target sizing.
* Screen-reader-friendly cart and checkout feedback.

Responsive behavior:

* Mobile-first layouts.
* Product grids that adapt without awkward gaps.
* Usable filters on small screens.
* Mobile-friendly navigation and cart.
* Image cropping that preserves important product details.
* Forms that remain usable on narrow screens.

Localization:

* Determine whether Arabic, English, or both are currently supported.
* If bilingual, document translation key conventions and locale routing based on the existing app.
* Support RTL and LTR at the layout and component level.
* Avoid hardcoded user-facing strings when the existing project has localization support.
* Use locale-aware number, currency, and date formatting.
* Display Egyptian Pound values consistently.
* Do not assume a particular translation library until the repository is inspected.

\---

# 11\. SEO, performance, and images

## SEO

Document:

* Metadata conventions.
* Page titles and descriptions.
* Canonical URLs.
* Open Graph and social previews.
* Product and collection metadata.
* Structured data only when accurate and supported.
* Sitemap and robots behavior.
* Indexing rules for filtered and duplicate pages.

Never add fake reviews, ratings, availability, prices, or structured product claims.

## Performance

Inspect and document:

* Next.js rendering and caching choices.
* Bundle size and client JavaScript.
* Dynamic imports where justified.
* Font loading.
* Image optimization.
* Data-fetching waterfalls.
* Layout shifts.
* Core Web Vitals monitoring, if configured.

Do not optimize based on guesses. Measure or identify the actual bottleneck first.

## Product imagery

* Use the existing image pipeline and storage conventions.
* Use `next/image` where appropriate for the detected Next.js setup.
* Define meaningful `alt` text for product images.
* Avoid layout shifts by providing appropriate dimensions or aspect ratios.
* Use responsive image sizes.
* Do not invent product image URLs or associate an image with a product unless verified.
* Distinguish real product photography from illustrative placeholders.
* Do not use a brand logo or product image in a misleading way.

\---

# 12\. Security and privacy in the frontend

Document:

* Authentication and session handling based on the backend contract.
* Protected route behavior as a UX layer, with backend authorization remaining authoritative.
* Safe handling of user-generated content.
* XSS-safe rendering.
* Safe external links.
* Upload restrictions and validation.
* Environment variable exposure rules.
* No secrets in `NEXT\_PUBLIC\_\*` variables.
* No sensitive customer details in client logs or analytics.
* No unnecessary personal data in browser storage.
* Appropriate handling of gift messages, addresses, and order details.

Never treat hidden UI controls as authorization. The backend must enforce permissions and resource ownership.

\---

# 13\. Testing strategy

Inspect existing test tools and scripts before proposing additions.

Document the appropriate testing layers for the actual stack:

1. **Type checking:** TypeScript checks using the real project command.
2. **Linting and formatting:** existing configured tools.
3. **Unit tests:** pure utilities, formatting, validation, and isolated logic.
4. **Component tests:** meaningful interactive components and state behavior.
5. **Integration tests:** API integration and feature flows where supported.
6. **End-to-end tests:** key customer journeys, only if the project has or approves an E2E tool.
7. **Accessibility checks:** automated checks plus manual keyboard and screen-reader-oriented review.
8. **Visual checks:** only if the existing tooling supports them and the task benefits from them.

Important journeys to cover:

* Browse collections.
* Filter products by age stage.
* Open a product detail page.
* View a gift box and understand its included items.
* Personalize a gift box.
* Add and remove cart items.
* Update quantities.
* Handle an unavailable product.
* Complete checkout up to the supported integration boundary.
* View an order confirmation.
* View order history.
* Use the storefront in Arabic/RTL if supported.

Do not claim a test passed unless it was actually run. Report skipped tests and reasons.

\---

# 14\. Frontend AI workflow files to create after approval

Adapt paths to the existing repository and installed Claude Code conventions.

## A. Project instructions

Create or update `CLAUDE.md` with:

* DAFA brand and product context.
* Actual frontend stack and versions.
* Exact existing folder structure and responsibilities.
* Router type and rendering conventions.
* TypeScript rules.
* UI and styling conventions.
* Component reuse rules.
* API integration conventions.
* State and form conventions.
* Accessibility, responsive, RTL/LTR, and localization rules.
* SEO, performance, and image rules.
* Security and privacy rules.
* Actual test, lint, typecheck, and build commands.
* Documentation lookup order.
* Approval gates and definition of done.

Do not copy generic commands into the instructions. Use only scripts and tools that actually exist in the repository.

## B. Focused agents

Create agents in the correct Claude Code location after inspecting the installed Claude Code version and conventions.

Suggested agents:

1. `flow-frontend-architect`

   * Reviews frontend architecture and boundaries.
   * Protects the existing folder structure.
   * Reviews Next.js rendering and data-flow decisions.
2. `flow-ui-implementer`

   * Implements approved UI work using existing components and tokens.
   * Does not introduce a new design system without approval.
3. `flow-nextjs-engineer`

   * Handles approved Next.js routing, rendering, metadata, caching, and server/client boundaries.
4. `flow-typescript-reviewer`

   * Reviews type safety, contracts, component props, and unsafe casts.
5. `flow-accessibility-reviewer`

   * Reviews semantics, keyboard use, focus, contrast, labels, and screen-reader behavior.
6. `flow-frontend-test-author`

   * Derives unit, component, integration, and E2E tests from acceptance criteria.
7. `flow-frontend-qa`

   * Runs the actual project checks and reports reproducible failures.
8. `flow-frontend-code-reviewer`

   * Reviews correctness, maintainability, security, performance, accessibility, and consistency.
9. `flow-brand-ux-reviewer`

   * Reviews whether the experience reflects DAFA' premium, trustworthy, gift-oriented positioning without sacrificing usability.
10. `flow-catalog-experience-reviewer`

    * Reviews product details, age filters, collection browsing, gift-box contents, and product information clarity.

Avoid overlapping responsibilities. Every agent must read `CLAUDE.md` and relevant project docs before acting.

## C. Reusable commands

Create commands compatible with the installed Claude Code version and repository conventions:

1. `/brainstorm`
2. `/frontend-system-design`
3. `/construct-spec`
4. `/develop-frontend`
5. `/write-frontend-tests`
6. `/manual-frontend-qa`
7. `/review-frontend`
8. `/review-accessibility`
9. `/review-performance`
10. `/update-frontend-docs`
11. `/develop-feature-e2e`

Every command must specify:

* Purpose and allowed scope.
* Required inputs.
* Relevant files and docs to read.
* Expected output.
* Whether it may edit files.
* Approval gates.
* Verification steps.
* Explicit actions it must not perform.

Commands must preserve the existing structure and must not claim checks passed unless they were actually executed.

## D. Reusable project skills

Create only skills that encode repeatable DAFA frontend knowledge:

* `nextjs-project-conventions`
* `typescript-quality-standards`
* `preserve-existing-frontend-structure`
* `server-client-component-boundaries`
* `frontend-api-contract-discipline`
* `catalog-and-age-filter-ux`
* `gift-box-customization-ux`
* `premium-commerce-ui`
* `accessible-component-patterns`
* `rtl-ltr-localization`
* `product-image-handling`
* `frontend-performance-review`
* `seo-for-commerce-pages`
* `frontend-security-and-privacy`
* `frontend-testing-strategy`
* `brand-content-integrity`

Inspect existing skills and tooling before installing anything. Prefer project-specific instructions over unnecessary external dependencies. Do not install a skill that conflicts with the actual Next.js version or repository architecture.

## E. Settings and permissions

Inspect existing Claude Code settings before changing them.

* Preserve existing permissions and hooks unless a change is necessary and approved.
* Use least privilege.
* Never put secrets in settings.
* Do not automatically approve destructive commands.
* Do not enable broad write permissions just to make the workflow easier.
* Explain any proposed hook or permission change before applying it.

\---

# 15\. Frontend documentation structure

This is a target content map, not permission to reorganize source folders. Adapt it to existing documentation conventions. If a `docs/` directory already exists, inspect and extend it rather than replacing it.

```text
docs/
  INDEX.md
  product/
    brand-experience.md
    storefront-requirements.md
    collections-and-catalog-ux.md
    age-stage-filtering.md
    gift-box-experience.md
    customer-journeys.md
  frontend/
    frontend-overview.md
    existing-folder-structure.md
    nextjs-routing-and-rendering.md
    typescript-standards.md
    component-and-design-system.md
    data-fetching-and-api-integration.md
    state-and-forms.md
    localization-and-rtl.md
    accessibility.md
    seo.md
    performance.md
    image-guidelines.md
    frontend-security.md
  workflows/
    build-a-page.md
    build-a-reusable-component.md
    integrate-an-api.md
    implement-a-form.md
    implement-a-commerce-flow.md
    add-a-locale-or-rtl-support.md
  quality/
    testing-strategy.md
    frontend-quality-gates.md
    accessibility-checklist.md
    performance-checklist.md
    code-review-checklist.md
  operations/
    frontend-quickstart.md
    environment-variables.md
  adr/
    0001-preserve-existing-frontend-structure.md
    0002-nextjs-rendering-conventions.md
```

Do not create empty documents for every possible topic. Create only documents that have meaningful, repository-specific content.

Suggested frontmatter:

```yaml
---
title: Document title
owner: DAFA Frontend
status: draft
last\_verified: YYYY-MM-DD
tags: \[]
related: \[]
---
```

Use Diátaxis as a classification lens, not a mandatory folder tree.

Required core docs, adapted to existing docs conventions:

* `docs/INDEX.md`
* `docs/product/brand-experience.md`
* `docs/product/storefront-requirements.md`
* `docs/product/collections-and-catalog-ux.md`
* `docs/product/age-stage-filtering.md`
* `docs/product/gift-box-experience.md`
* `docs/frontend/frontend-overview.md`
* `docs/frontend/existing-folder-structure.md`
* `docs/frontend/nextjs-routing-and-rendering.md`
* `docs/frontend/typescript-standards.md`
* `docs/frontend/component-and-design-system.md`
* `docs/frontend/data-fetching-and-api-integration.md`
* `docs/frontend/accessibility.md`
* `docs/frontend/localization-and-rtl.md`
* `docs/quality/testing-strategy.md`
* `docs/quality/frontend-quality-gates.md`
* `docs/operations/frontend-quickstart.md`

\---

# 16\. Frontend decisions that require evidence or approval

Do not silently decide these items:

* App Router versus Pages Router migration.
* Whether to introduce or change a state-management library.
* Whether to introduce or change a data-fetching library.
* Whether to introduce a component library or design system.
* Whether to introduce a form or schema-validation library.
* Whether to add an internationalization library.
* Whether to add an E2E or visual-regression testing tool.
* Whether to add analytics or session replay.
* Whether to add a CMS.
* Whether to add a custom gift-box builder.
* Whether to create an admin frontend.
* Whether to change the existing folder structure.
* Whether to change rendering, caching, or deployment behavior.

For each recommendation, explain:

* The current repository evidence.
* The problem being solved.
* 2–3 realistic options when alternatives exist.
* Trade-offs in complexity, maintainability, performance, accessibility, security, and cost.
* Your recommendation.
* What approval is required.

Do not add a library simply because it is popular.

\---

# 17\. Interactive frontend system-design command

`/frontend-system-design` must work interactively:

1. Read `CLAUDE.md` and relevant frontend/product docs.
2. Inspect the current implementation before proposing changes.
3. Preserve existing folder structure and conventions.
4. Ask one focused question at a time.
5. Present 2–3 options only when a genuine decision exists.
6. Explain trade-offs and repository-specific consequences.
7. Recommend one option with evidence.
8. Wait for my decision.
9. Record approved architectural decisions in an ADR.
10. Update relevant documentation.
11. Do not implement the feature during system design.

Topics include:

* Route and layout design.
* Server/client component boundaries.
* Product listing and filtering.
* Product detail experience.
* Gift-box composition and personalization.
* Cart and checkout UX.
* API integration.
* State and caching.
* Forms and validation.
* Arabic/English and RTL/LTR.
* Image strategy.
* SEO and performance.
* Accessibility.
* Testing and quality gates.

\---

# 18\. Standard frontend development lifecycle

Use this workflow:

`/brainstorm` → `/construct-spec` → approval → `/develop-frontend` → `/write-frontend-tests` → `/manual-frontend-qa` → `/review-frontend` → `/review-accessibility` when relevant → `/update-frontend-docs`

A frontend feature specification must include:

* Problem and customer/business value.
* User roles and user stories.
* Scope and non-goals.
* Existing routes and components affected.
* UX behavior and responsive states.
* Loading, empty, error, success, and disabled states.
* Accessibility requirements.
* Arabic/English and RTL/LTR impact.
* API contracts and data requirements.
* Server/client component decisions, where applicable.
* State and form behavior.
* Security and privacy considerations.
* SEO and metadata impact.
* Performance considerations.
* Acceptance criteria.
* Test plan.
* Documentation updates.
* Assumptions and unresolved questions.

## Definition of done

* Matches the approved specification.
* Preserves the existing folder structure.
* Reuses existing components and design tokens where appropriate.
* Follows the actual Next.js and TypeScript conventions.
* Uses server/client boundaries deliberately.
* Handles loading, empty, error, and success states.
* Includes accessible semantics and keyboard behavior.
* Works responsively.
* Supports RTL/LTR where required by the supported locales.
* Uses backend-authoritative prices, stock, and permissions.
* Does not invent product facts or safety claims.
* Relevant tests pass.
* Actual lint, typecheck, and build commands pass.
* No secrets or sensitive customer information are exposed.
* Relevant docs and API contracts are updated.
* Final report lists changed files, checks actually executed, results, and known limitations.

\---

# 19\. Review and parallel work

For substantial changes, independent reviewers may inspect:

* Next.js rendering and route correctness.
* TypeScript quality and API contracts.
* UI consistency and brand experience.
* Accessibility and responsive behavior.
* Performance and image handling.
* Security and privacy.
* Test coverage and edge cases.

The main agent must verify review findings against the actual code. Do not report speculation as a confirmed defect.

Parallel implementation is allowed only after component interfaces, API contracts, and file ownership are clear. Do not assign multiple agents to edit the same files or work on tasks that depend on unresolved decisions. The main agent owns integration and final verification.

\---

# 20\. Initial inspection and approval gate

Before creating or editing any file, inspect and report:

1. Actual repository root and package manager.
2. Complete existing folder tree, including hidden configuration folders where relevant.
3. Important route, layout, page, component, hook, utility, service, and type files, using the repository's actual terminology.
4. Next.js, React, TypeScript, and Node versions as declared or detected.
5. App Router, Pages Router, or mixed routing setup.
6. Styling system, design tokens, fonts, component library, and icon system.
7. Data-fetching, API client, state management, forms, and validation tools.
8. Authentication and protected-route conventions.
9. Localization and RTL/LTR support, if any.
10. Image storage and optimization conventions.
11. Existing tests, linting, formatting, typecheck, build, and E2E scripts.
12. Existing `CLAUDE.md`, `.claude/`, agents, commands, skills, hooks, settings, and docs.
13. Existing frontend/backend API integration and any available API contract.
14. Existing brand assets and design references.
15. Architectural inconsistencies or risks, with evidence and exact file references.

Then propose:

* A concise explanation of the current frontend architecture.
* A map of the existing folder structure and responsibilities.
* The conventions AI agents must follow.
* The exact documentation files to create or update and their locations.
* The exact `CLAUDE.md`, agents, commands, and skills to create or update.
* Any external skills or tools worth adding, with justification.
* A phased execution plan.
* Open questions that block accurate documentation.

**Stop and wait for my approval. Do not create, move, rename, or modify any files before approval.**

\---

# 21\. Execution and verification after approval

After I approve the plan:

1. Create or update only the agreed frontend documentation and AI workflow files.
2. Preserve the application source tree exactly.
3. Do not implement application features.
4. Do not reorganize or rename existing folders or files.
5. Ensure every instruction references real paths and actual commands.
6. Ensure docs reflect the actual Next.js version and router.
7. Ensure there are no invented dependencies, API endpoints, components, or design tokens.
8. Ensure all docs link correctly and the documentation index is accurate.
9. Validate Markdown and frontmatter where tooling exists.
10. Validate JSON settings if any are changed.
11. Run only relevant documentation/configuration checks.
12. Do not run a full build unless it is relevant and safe; if run, report the actual result.
13. Report created and updated files, explicitly confirm that application source files and folder structure were preserved, list checks and results, list pending decisions, and confirm that no application features were implemented.

\---

# Final instruction

The goal is not to generate the maximum number of files or impose a fashionable architecture.

The goal is a **clear, strict, maintainable, brand-aware frontend AI engineering workflow for DAFA using Next.js and TypeScript**, tailored to the repository that already exists.

**Start by inspecting the existing frontend project. Present evidence-based findings and a proposed plan. Ask for my approval. Do not generate files or application code until I approve.**

