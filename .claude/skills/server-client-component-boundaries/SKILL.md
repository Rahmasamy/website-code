---
name: server-client-component-boundaries
description: When DAFA frontend code should be a Server Component vs a Client Component, how to keep "use client" boundaries small, and how to pass data across them. Use when creating components, adding interactivity, or reviewing "use client" usage.
---

# Server and client component boundaries

Decision: [ADR-0010](../../../docs-hub/adr/0010-nextjs-rendering-conventions.md).

## Default: Server Component

Pages, layouts, static sections, product/box content, metadata and server-side data loading stay on the server. They ship no JavaScript for their own rendering.

## Use "use client" only when the component needs

- State or effects (`useState`, `useEffect`, `useRef` for DOM), event handlers (`onClick`, `onChange`, form input).
- Browser APIs (`window`, `localStorage`, `IntersectionObserver`), or a hook that requires the client (`useRouter`, `useSearchParams`).

Write the reason in your report (e.g. "quantity stepper needs state").

## Keep the boundary small

- Put `"use client"` on the **leaf** that needs interactivity (a stepper, a filter drawer, a gift-message field), and keep the rest of the page a Server Component that passes serializable props down.
- Server Components can be passed as `children` into Client Components.
- Props across the boundary must be serializable (no functions, class instances or Dates from server to client).

## Current state (evidence)

Twenty files are `"use client"`, mostly whole page modules: `ShopBoxesPage`, `SingleBoxPage`, `CartPage`, `CheckoutPage`, `ProfilePage`, `FavoritesPage`, `OrderSuccessPage`, `Navbar`, `Footer`, auth forms, and some home sections. This is acceptable for static mock UI but must be split when pages start loading real data: fetch on the server, render content on the server, and isolate interactive pieces. Do not mass-refactor existing pages outside an approved spec.

## Never

- Add `"use client"` to a layout or page by default.
- Import server-only code (secrets, server fetch helpers) into a client file.
