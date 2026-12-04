---
name: typescript-quality-standards
description: DAFA frontend TypeScript rules - strict mode, prop types, API and form types, discriminated UI states, no any or unsafe casts, type-only imports, where types live. Use when writing or reviewing frontend types, props, API integration or forms.
---

# TypeScript quality standards (DAFA frontend)

Config: `frontend/tsconfig.json` with `strict: true`, `moduleResolution: bundler`, aliases `@/*` → `src/*`, `@/components/*` → `components/*`, `@/lib/*` → `lib/*`. Check with `npm run typecheck`. **Never loosen compiler options** to make code compile.

## Rules

1. **No `any`.** Use `unknown` for external data and narrow it. No `@ts-ignore`; `@ts-expect-error` only with a comment and an issue.
2. **No unchecked casts** of API or storage data (`as Product`). Validate or narrow first. Non-null `!` only where the invariant is guaranteed and obvious.
3. **Props**: an exported `interface XProps` next to the component (pattern in `Buttons/Button.tsx`, `Input/Input.tsx`, `Badges/Badge.tsx`); extend native props (`React.ButtonHTMLAttributes<HTMLButtonElement>`) when wrapping an element; union string literals for variants (`"primary" | "outline"`).
4. **UI state as discriminated unions** rather than several booleans:
   ```ts
   type LoadState<T> = { status: "idle" } | { status: "loading" } | { status: "success"; data: T } | { status: "error"; code: string; message: string };
   ```
5. **API types** follow the backend envelope documented in `docs-hub/architecture/api-design.md`:
   ```ts
   type ApiSuccess<T> = { success: true; data: T; meta?: Record<string, unknown> };
   type ApiFailure = { success: false; error: { code: string; message: string; details?: unknown; correlationId?: string } };
   ```
   Define only fields the contract documents. Do not copy backend entities.
6. **Where types live**: a type used by one module stays in that module (`src/modules/<Feature>/types/`, e.g. `ShopBoxes/types/shop.types.ts`). Shared by several modules: `src/shared/types/` (exists; `api-error.ts` is a placeholder). Do not create a catch-all `types.ts`.
7. **Type-only imports**: `import type { Metadata } from "next";`.
8. **Money**: numbers in minor units from the API; format only at render time.
9. Mock data types (`DetailedBox` in `src/shared/lib/consts/boxesData.ts`) are temporary UI shapes, not the API contract; replace them when integrating.
