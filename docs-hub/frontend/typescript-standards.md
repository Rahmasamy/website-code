---
title: TypeScript standards (frontend)
owner: DAFA Frontend
status: draft
last_verified: 2026-12-04
tags: [frontend, typescript]
related: [data-fetching-and-api-integration.md, state-and-forms.md, ../architecture/api-design.md]
---

# TypeScript standards (frontend)

Skill: `typescript-quality-standards`. Reviewer: `flow-typescript-reviewer`.

## Compiler settings (`frontend/tsconfig.json`)

`strict: true`, `noEmit`, `isolatedModules`, `moduleResolution: bundler`, `jsx: react-jsx`, `allowJs`, `skipLibCheck`; aliases `@/*`, `@/components/*`, `@/lib/*`. TypeScript 7.0.2. Do not loosen these.

## Conventions

| Topic | Rule | Existing example |
|---|---|---|
| Component props | Exported `interface <Name>Props` next to the component; extend native element props when wrapping | `ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>` |
| Variants | String-literal unions | `variant?: "primary" \| "secondary" \| "outline" \| …` |
| Feature types | In the module's `types/` | `src/modules/ShopBoxes/types/shop.types.ts` |
| Shared types | `src/shared/types/` only when used by several modules | `api-error.ts` (placeholder) |
| API types | Mirror the documented envelope and fields only; no blind copies of backend entities | see [data-fetching-and-api-integration.md](data-fetching-and-api-integration.md) |
| UI state | Discriminated unions (`status: "loading" \| "success" \| "error"`) over parallel booleans | — |
| Imports | `import type` for types | `import type { Metadata } from "next";` |
| Unsafe code | No `any`, no `@ts-ignore`, no unchecked casts of external data | — |
| Money | Integer minor units from the API; format at render | — |

## Mock data

`DetailedBox` and `BoxContentItem` in `src/shared/lib/consts/boxesData.ts` describe mock UI data, not the API. Replace them with contract types when the catalog API is integrated; do not extend them as if they were the contract.
