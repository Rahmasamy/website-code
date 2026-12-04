---
name: nextjs-project-conventions
description: How DAFA's frontend uses Next.js 16.4 App Router - route groups, layouts, page composition from modules, metadata, static params, async params, proxy.ts, redirects, next/font, and where to read version-correct docs. Use for any route, layout, page, metadata or rendering change in frontend/.
---

# Next.js project conventions (DAFA frontend)

**Versions:** Next 16.4.6, React 19.3.1, TypeScript 7.0.2 (strict). **App Router only** (no `pages/`). Read version-matched docs in `frontend/node_modules/next/dist/docs/01-app/` before relying on memory; APIs changed in recent majors.

## Routes and layouts

```
src/app/layout.tsx           root: <html lang="ar" dir="rtl"> with next/font variables, globals.css, site metadata
src/app/(root)/layout.tsx    storefront shell: NavBar + <main> + Footer
src/app/(root)/...           page.tsx, shop, shop/[id], cart, checkout, favorites, occasions, order-success, profile,
                             about, contact-us
src/app/(auth)/...           the only auth pages: login, register, forgot-password, reset-password, verify-otp
src/app/(dashboard)/         admin area (first-release scope; placeholder today)
src/app/auth/google/callback OAuth callback page
```

- Pages are thin Server Components that render a module component: `export default function Page() { return <ShopBoxesPage />; }`.
- Dynamic routes await `params` (a Promise): `const { id } = await params;`.
- Static generation for known ids uses `generateStaticParams` (see `shop/[id]/page.tsx`); metadata via `export const metadata` or `generateMetadata`.
- `proxy.ts` (Next 16 rename of `middleware.ts`) exports `proxy`; empty matcher today.
- `next.config.ts` holds permanent redirects for consolidated legacy URLs (`/boxes/:id`, `/auth/*`). Keep them; add a redirect whenever a public URL moves.
- Fonts: `next/font/google` in `src/app/layout.tsx` (`--font-noto-arabic`, `--font-dm-sans`). Never add `<link>` tags to Google Fonts.
- Not present yet: `loading.tsx`, `error.tsx`, `not-found.tsx`, route handlers, server actions, sitemap, robots. Add only when a spec needs them.

## Rules

- Keep the existing route groups; never move a route between groups or add a group without approval.
- One canonical URL per page: box details live at `/shop/[id]`; auth pages live in `(auth)`.
- `next.config.ts`, `tsconfig.json` and `package.json` changes need approval.
- After routing changes check `npm run build`'s route table (static `○`, SSG `●`, dynamic `ƒ`) and run `npm run test:e2e`.
