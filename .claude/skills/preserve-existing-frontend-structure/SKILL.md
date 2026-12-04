---
name: preserve-existing-frontend-structure
description: The DAFA frontend folder map and the rule to preserve it - where new code goes, the canonical components and routes, and what needs approval. Use before creating any frontend file, component, hook, service or type.
---

# Preserve the existing frontend structure

Decision: [ADR-0009](../../../docs-hub/adr/0009-preserve-existing-frontend-structure.md); cleanup of duplicates: [ADR-0012](../../../docs-hub/adr/0012-launch-scope-and-frontend-cleanup.md). Full map: `docs-hub/frontend/existing-folder-structure.md`.

## Where things go

| You are adding | Put it in | Notes |
|---|---|---|
| A route/page | `src/app/<group>/<segment>/page.tsx` | Thin; renders a module component. Storefront in `(root)`, auth in `(auth)`, admin in `(dashboard)` |
| Feature UI | `src/modules/<Feature>/` (PascalCase, e.g. `ShopBoxes`, `SingleBox`) | Sub-folders used today: `components/`, `hooks/`, `services/`, `types/`, `store/`, `config/` |
| A feature's API calls | `src/modules/<Feature>/services/` | Using the shared client in `src/shared/api/api-client.ts` |
| A component reused by several features | `src/shared/components/common/<Category>/` | Existing: Badges, Buttons, Cards, Input, Spinners, BrandLogo |
| An icon | `src/shared/components/icons/Icons.tsx` | Hand-written SVG components; no icon library |
| Constants / mock data | `src/shared/lib/consts/` | `boxesData.ts` is mock data |
| Shared utilities | `src/shared/lib/utils/<Area>/` | |
| Shared types | `src/shared/types/` | Only when used by several modules |
| Providers | `src/providers/` | `query-provider.tsx` is a placeholder |
| Tests | `src/test/component/`, `src/test/unit/`, `e2e/` | |

## Canonical pieces

`Buttons/Button`, `Input/Input`, `Input/InputOtp`, `Badges/Badge`, `Cards/ProductCard`, `Cards/SectionHeader`, `Spinners/Spinner`, `BrandLogo/BrandLogo`; `src/modules/Navbar`, `src/modules/Footer` (via `src/layout/*` wrappers). Box details: `/shop/[id]`. Auth: `(auth)` group. The legacy `components/ui/common/*`, duplicate buttons/badges/login buttons, `/boxes/[id]` and `(root)/auth/*` were removed on 2026-12-04; do not recreate them.

Remaining `export {}` placeholders (API client, auth hooks/services/store, react-query client, query provider, utils, shared types) are for planned features: fill them instead of creating parallel files.

## Needs approval

New top-level or `src/` folders, new route groups, renames, moves, deleting files outside a task, or a module folder outside the PascalCase convention. Present options; do not create the folder first.
