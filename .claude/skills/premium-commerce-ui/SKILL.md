---
name: premium-commerce-ui
description: DAFA visual language and component reuse rules - Tailwind tokens, typography, spacing, radii, shadows, buttons, cards, badges, imagery, motion and states - so screens feel premium through consistency rather than decoration. Use for any UI implementation or visual review.
---

# Premium commerce UI (DAFA)

Source of tokens: `frontend/tailwind.config.js` (mirrored as CSS variables in `src/app/globals.css` and constants in `src/shared/lib/consts/designSystem.ts`). Final brand tokens are pending approval (`docs-hub/product/brand-guide.md`); use the existing ones and invent none.

## Tokens to use

- Colors: `cream`, `white`, `sage` (`light`, `dark`), `rose` (`light`), `taupe` (`dark`), `charcoal`, `text-muted`, `border`, `error`, `primary` (`hover`, `foreground`), `secondary`.
- Type: `font-arabic` (Noto Sans Arabic, default on body), `font-sans` (DM Sans, Latin/numbers); sizes `text-display`, `text-h1`, `text-h2`, `text-h3`, `text-body`, `text-small`, `text-caption`.
- Radii: `rounded-sm/md` (8px), `lg` (12), `xl` (16), `2xl` (24), `pill`/`full`. Shadows: `shadow-soft`, `shadow-card`, `shadow-floating`.
- Breakpoints: Tailwind defaults (`sm` 640, `md` 768, `lg` 1024, `xl` 1280); design mobile-first.

## Components first

`Button` (variants primary, secondary, outline, ghost, sage, rose; sizes sm/md/lg with vertical padding), `Input`, `InputOtp`, `Badge`, `ProductCard`, `SectionHeader`, `Spinner`, `BrandLogo`, icons in `Icons.tsx`. Extend a component with a variant before creating a new one; no second component library.

## Rules

- No new hex values (about 50 arbitrary hex classes exist, e.g. `#4F4640`, `#3A332F`; replace with tokens when touching those lines).
- Avoid classes Tailwind 3 does not generate: `shadow-xs` (27 uses, renders nothing), `h-18`, `animate-in`/`fade-in` (need an uninstalled plugin).
- Whitespace and alignment over decoration; one primary action per section; consistent card and image ratios.
- States: hover, active, visible focus (`focus-visible:ring-taupe-dark`), disabled (`opacity-50`), loading (`isLoading` on `Button`).
- Motion: short transitions (`duration-200`), purposeful; add `motion-reduce:transition-none` / `motion-reduce:animate-none` to any animation.
- Status never by color alone (add text or an icon with a label).
- Premium does not mean hiding information: price, contents and safety details stay visible.
