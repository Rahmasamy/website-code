---
title: Frontend folder structure
owner: DAFA Frontend
status: draft
last_verified: 2026-12-04
tags: [frontend, structure]
related: [frontend-overview.md, ../adr/0009-preserve-existing-frontend-structure.md, ../adr/0012-launch-scope-and-frontend-cleanup.md, ../backend/existing-folder-structure.md]
---

# Frontend folder structure

The structure below is preserved ([ADR-0009](../adr/0009-preserve-existing-frontend-structure.md)). New code goes into existing folders; new folders, renames and moves need approval. Duplicates and unused placeholders were removed on 2026-12-04 ([ADR-0012](../adr/0012-launch-scope-and-frontend-cleanup.md)). Mirror of [backend existing-folder-structure.md](../backend/existing-folder-structure.md).

```
frontend/
  src/
    app/                          # routes only (App Router)
      layout.tsx  globals.css     # root html (lang=ar, dir=rtl), next/font fonts, global styles, site metadata
      (root)/                     # storefront: layout.tsx = NavBar + main + Footer
        page.tsx about/ contact-us/ occasions/ shop/ shop/[id]/ cart/ checkout/ order-success/ profile/ favorites/
      (auth)/                     # the only auth pages: login/ register/ forgot-password/ reset-password/ verify-otp/
      (dashboard)/layout.tsx dashboard/   # admin area (in scope for the first release; placeholder page today)
      auth/google/callback/       # OAuth callback page
    modules/<Feature>/            # feature UI + logic, PascalCase
      Budget Cart Checkout CustomMessage FAQ Favorites Footer Hero HowToOrder Instagram Navbar
      Occasions OrderSuccess Profile ShopBoxes SingleBox SpecialBoxes Testmonials User WhyBrand
      auth                        # auth/{components,config,hooks,services,store,types}
      index.ts                    # barrel of page/section components
    layout/                       # thin wrappers used by layouts/pages: NavBar, Footer, Home, profile/ProfileLayout
    shared/
      api/                        # api-client.ts, env.ts (placeholders until API integration)
      components/common/          # Badges/Badge, Buttons/Button, Cards/{ProductCard,SectionHeader}, Input/{Input,InputOtp},
                                  # Spinners/Spinner, BrandLogo/BrandLogo
      components/icons/Icons.tsx  # SVG icon components
      lib/consts/                 # boxesData.ts (mock), designSystem.ts
      lib/react-query/            # placeholder (data-fetching library pending)
      lib/utils/{Auth,Data,Error} # placeholders
      types/                      # api-error.ts (placeholder)
    providers/                    # query-provider.tsx (placeholder)
    test/                         # setup.ts, component/ (Vitest), unit/ (when needed)   [ADR-0011]
  lib/utils.ts                    # placeholder referenced by components.json (@/lib/*)
  public/images/                  # brand photography
  e2e/                            # Playwright journeys                                [ADR-0011]
  proxy.ts                        # Next 16 proxy (formerly middleware.ts); no-op, empty matcher
  next.config.ts                  # permanent redirects for consolidated legacy URLs
  vitest.config.mts  playwright.config.ts  tailwind.config.js  postcss.config.js  tsconfig.json
```

## Canonical locations

| Responsibility | Location |
|---|---|
| Button | `src/shared/components/common/Buttons/Button.tsx` |
| Text input / OTP | `src/shared/components/common/Input/{Input,InputOtp}.tsx` |
| Badge | `src/shared/components/common/Badges/Badge.tsx` |
| Product/box card, section header | `src/shared/components/common/Cards/{ProductCard,SectionHeader}.tsx` |
| Navbar / Footer | `src/modules/Navbar/Navbar.tsx`, `src/modules/Footer/Footer.tsx` (wrapped by `src/layout/NavBar`, `src/layout/Footer`) |
| Icons | `src/shared/components/icons/Icons.tsx` |
| Box detail page | `/shop/[id]` only (`/boxes/:id` redirects) |
| Auth pages | `(auth)` group only (`/auth/login`, `/auth/signup`, `/auth/forget-pass`, `/auth/otp-verify`, `/auth/new-pass`, `/auth/success-pass` redirect) |

Remaining `export {}` placeholders (API client and env, auth hooks/services/store/types/config, User services/types/config, react-query client, query provider, utils, shared types) are kept for planned features: fill them instead of creating parallel files.

## Import aliases

`@/*` → `src/*` · `@/lib/*` → `lib/*` (`tsconfig.json`, mirrored in `vitest.config.mts`). The `@/components/*` alias remains in `tsconfig.json` but its folder was removed with the legacy placeholders; do not recreate it without approval.
