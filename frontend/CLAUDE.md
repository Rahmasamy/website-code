# Frontend Track: Project Instructions

Read the shared [`../CLAUDE.md`](../CLAUDE.md) first (brand, product safety, approval gates). This file holds the frontend track rules. It mirrors [`../backend/CLAUDE.md`](../backend/CLAUDE.md) section by section.

## 1. Stack

Next.js **16.4.6, App Router only**, React 19.3.1, TypeScript 7.0.2 (`strict`), Tailwind CSS 3.4.19, hand-written SVG icons, `next/font` (Noto Sans Arabic, DM Sans; self-hosted), Vitest 5 + Testing Library + jsdom, Playwright 1.65, npm. **Not installed:** data-fetching, state, form/validation, component, icon, animation and i18n libraries. Arabic-only UI (`<html lang="ar" dir="rtl">`). Overview: [`docs-hub/frontend/frontend-overview.md`](../docs-hub/frontend/frontend-overview.md).

For Next.js APIs read the version-matched docs in `node_modules/next/dist/docs/` (e.g. `params` is a Promise; `middleware.ts` is renamed `proxy.ts`), not memory of older versions.

## 2. Commands (run in `frontend/`)

| Purpose | Command |
|---|---|
| Dev server | `npm run dev` |
| Typecheck | `npm run typecheck` |
| Unit + component tests | `npm test` (watch: `npm run test:watch`) |
| End-to-end tests | `npm run test:e2e` (reuses or starts `next dev` on port 3000; needs `npx playwright install chromium` once) |
| Production build | `npm run build` (check the route table) |
| Lint | `npm run lint`: **ESLint not installed, empty config**, report as skipped |

## 3. Structure (preserve it)

```
src/app/                 # routes only: (root) storefront (NavBar + main + Footer), (auth) standalone auth, (dashboard) placeholder
src/modules/<Feature>/   # feature UI and logic, PascalCase (ShopBoxes, SingleBox, Cart, Checkout, Profile, Favorites, auth, ...)
src/layout/              # thin wrappers used by layouts (NavBar, Footer, Home, ...)
src/shared/              # api/ (client, placeholder), components/common/*, components/icons/Icons.tsx, lib/consts, lib/utils, types/
src/providers/           # providers (placeholder)
src/test/                # Vitest setup and component/unit tests
e2e/                     # Playwright journeys
```

Do not create, rename, move or delete folders without approval ([ADR-0009](../docs-hub/adr/0009-preserve-existing-frontend-structure.md)). Canonical vs legacy components and aliases (`@/*`, `@/components/*`, `@/lib/*`): [`docs-hub/frontend/existing-folder-structure.md`](../docs-hub/frontend/existing-folder-structure.md).

## 4. Workflow (frontend track)

`/frontend-system-design` → `/develop-frontend` → `/write-frontend-tests` → `/manual-frontend-qa` → `/review-frontend` (+ `/review-accessibility`, `/review-performance`) → `/update-frontend-docs` (shared before: `/brainstorm`, `/construct-spec`; whole flow: `/develop-feature-e2e`).

Agents: `flow-frontend-architect`, `flow-ui-implementer`, `flow-nextjs-engineer`, `flow-typescript-reviewer`, `flow-accessibility-reviewer`, `flow-frontend-test-author`, `flow-frontend-qa`, `flow-frontend-code-reviewer`, `flow-brand-ux-reviewer`, `flow-catalog-experience-reviewer`, `flow-frontend-docs-updater`. Skills: `nextjs-project-conventions`, `preserve-existing-frontend-structure`, `server-client-component-boundaries`, `typescript-quality-standards`, `frontend-api-contract-discipline`, `frontend-security-and-privacy`, `frontend-testing-strategy`, `premium-commerce-ui`, `accessible-component-patterns`, `rtl-ltr-localization`, `product-image-handling`, `catalog-and-age-filter-ux`, `gift-box-customization-ux`, `seo-for-commerce-pages`, `frontend-performance-review`.

## 5. Configuration and security

- Only non-secret values in `NEXT_PUBLIC_*` (the future API base URL); `.env*` files are git-ignored and never read by agents.
- Auth is httpOnly cookies set by the backend: send `credentials: "include"`, never read or store tokens. Protected routes are UX only; the backend authorizes.
- No `dangerouslySetInnerHTML` with user or API content; `rel="noopener noreferrer"` on `target="_blank"` links.
- No personal data (names, phones, addresses, gift messages) in browser storage, logs or analytics.
- No changes to `package.json`, lockfile, `tsconfig.json`, `next.config.ts` or lint config without approval. Skill `frontend-security-and-privacy`.

## 6. Code conventions

- **Server Components by default**; `"use client"` only on the smallest component needing state, effects, handlers or browser APIs, with the reason stated ([ADR-0010](../docs-hub/adr/0010-nextjs-rendering-conventions.md)). Pages stay thin and render module components.
- **Reuse first**: `src/shared/components/common/*` (`Button`, `Input`, `InputOtp`, `Badge`, `ProductCard`, `SectionHeader`, `Spinner`, `BrandLogo`) and `Icons.tsx`; no second component library.
- **Tokens only**: Tailwind theme colors, type scale, radii and shadows ([`component-and-design-system.md`](../docs-hub/frontend/component-and-design-system.md)); no new hex values; avoid classes Tailwind 3 does not generate (`shadow-xs`, `h-13`, `h-18`, `min-h-12`, `animate-in`).
- **TypeScript**: strict, no `any` or unchecked casts, exported prop interfaces, discriminated UI states, `import type` ([`typescript-standards.md`](../docs-hub/frontend/typescript-standards.md)).
- **RTL**: logical utilities (`ms/me/ps/pe/start/end`); `dir="ltr"` only for codes, emails, phones.

## 7. Data and API

- No API integration exists yet; pages use mock data (`src/shared/lib/consts/boxesData.ts`) and 31 placeholder files (`export {}`) await their features.
- The contract is [`docs-hub/architecture/api-design.md`](../docs-hub/architecture/api-design.md) (implemented) and [`system-design.md` §3](../docs-hub/architecture/system-design.md) (planned URLs). Never invent endpoints or fields.
- When integrating: one client in `src/shared/api/api-client.ts`; feature calls in `src/modules/<Feature>/services/`; backend envelope and `error.code` handling; filters and pagination in the URL; `Idempotency-Key` on orders; prices, totals, stock and permissions always from the backend ([`data-fetching-and-api-integration.md`](../docs-hub/frontend/data-fetching-and-api-integration.md), [`state-and-forms.md`](../docs-hub/frontend/state-and-forms.md)).
- Never hardcode prices, ratings, stock or product claims (current UI contains unverified claims and placeholder prices; see the brand guide claims audit).

## 8. Testing

Component/unit tests in `src/test/component/` and `src/test/unit/` (Vitest + Testing Library, query by role/label, `userEvent`); journeys in `e2e/` (Playwright, mobile + desktop, `ar-EG`). Every acceptance criterion and UI state (loading, empty, error, success, disabled) gets a test. Strategy: [`docs-hub/quality/frontend-testing-strategy.md`](../docs-hub/quality/frontend-testing-strategy.md).

## 9. Accessibility, RTL, SEO, performance and images

WCAG 2.1 AA ([`accessibility.md`](../docs-hub/frontend/accessibility.md), [checklist](../docs-hub/quality/accessibility-checklist.md)); Arabic RTL and EGP formatting with `Intl` ([`localization-and-rtl.md`](../docs-hub/frontend/localization-and-rtl.md)); accurate metadata and no fake structured data ([`seo.md`](../docs-hub/frontend/seo.md)); Core Web Vitals targets LCP < 2.5 s, INP < 200 ms, CLS < 0.1 ([`performance.md`](../docs-hub/frontend/performance.md)); `next/image` with sizes and verified alt text ([`image-guidelines.md`](../docs-hub/frontend/image-guidelines.md)). Respect `prefers-reduced-motion`; mobile-first at 360–390 px.

## 10. Definition of done (frontend)

All gates in [`docs-hub/quality/frontend-quality-gates.md`](../docs-hub/quality/frontend-quality-gates.md): approved spec matched, structure preserved, components and tokens reused, server/client boundaries deliberate, states handled, accessible, responsive and RTL-correct, backend-authoritative data, `npm run typecheck`, `npm test`, `npm run build` (and `npm run test:e2e` when a journey changed) actually run and passing, docs updated, final report with real check results and lint reported as skipped.
