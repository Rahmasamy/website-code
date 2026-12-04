---
title: Components and design system
owner: DAFA Frontend
status: draft
last_verified: 2026-12-04
tags: [frontend, design-system, components]
related: [../product/brand-guide.md, ../product/brand-experience.md, accessibility.md, image-guidelines.md]
---

# Components and design system

Skill: `premium-commerce-ui`. Final brand tokens are **pending approval** ([brand-guide.md](../product/brand-guide.md)); everything below is what exists today.

## Tokens (`frontend/tailwind.config.js`)

| Group | Tokens |
|---|---|
| Colors | `cream #F7F3EE`, `white`, `sage #B8C4B5` (`light #E6EBE4`, `dark #5C6B59`), `rose #D9B6B1` (`light #F3E6E3`), `taupe #8A6F63` (`dark #6F574C`), `charcoal #333333`, `text-muted`/`muted #6B625C`, `border #E4DBD1`, `error #D3412F`, `primary #6F574C` (`hover #5A443A`), `secondary #8A6F63` |
| Fonts | `font-arabic` (Noto Sans Arabic; body default), `font-sans` (DM Sans) |
| Type scale | `display` 48, `h1` 36, `h2` 28, `h3` 22, `body` 16, `small` 14, `caption` 12 (px) |
| Radii | `sm`/`md` 8, `lg` 12, `xl` 16, `2xl` 24, `pill`/`full` |
| Shadows | `soft`, `card`, `floating` (warm taupe-tinted) |
| Breakpoints | Tailwind defaults |

The same colors exist as CSS variables in `src/app/globals.css` and as constants in `src/shared/lib/consts/designSystem.ts`; keep the three in sync. Fonts come from `next/font/google` in `src/app/layout.tsx`, which defines `--font-noto-arabic` and `--font-dm-sans`; Tailwind `font-arabic`/`font-sans` use them.

## Shared components (`src/shared/components/common/`)

| Component | API summary |
|---|---|
| `Buttons/Button` | `variant` primary/secondary/outline/ghost/sage/rose · `size` sm/md/lg (vertical padding `py-2.5/3/4`) · `fullWidth` · `isLoading` (spinner + "جاري التحميل...", disabled) · `icon` + `iconPosition` |
| `Input/Input` | labelled text input (`InputProps`) |
| `Input/InputOtp` | controlled N-digit OTP, LTR group, paste and autofill, writes to the first empty box |
| `Badges/Badge` | small label with variants |
| `Cards/ProductCard` | box card (title, subtitle, price, tag, image, link); **defaults `rating` to 5**: pass real data or hide |
| `Cards/SectionHeader` | section title block |
| `Spinners/Spinner`, `BrandLogo/BrandLogo`, `Search/SearchTabs`, `BePartner/BePartner` | |
| Icons | `src/shared/components/icons/Icons.tsx`: SVG components with a `size` prop (e.g. `ChevronDownIcon`, `SparklesIcon`, `HeartIcon`, `TrashIcon`) |

## Patterns in use

Navigation: `Navbar` (client) with cart/favorites links; footer with newsletter form. Overlays: mobile filters (`mobileFiltersOpen` in `ShopBoxesPage`). Accordions: care and shipping sections in `SingleBoxPage`. Toggle: gift card switch (`role="switch"`). No dialog/drawer primitive exists yet; build one accessibly when needed (skill `accessible-component-patterns`).

## Rules

- Reuse and extend before creating; no second component library without approval.
- No new hex values; replace arbitrary hex classes (about 50 today) with tokens when touching them.
- Do not use classes Tailwind 3 does not generate: `shadow-xs`, `h-13`, `h-18`, `min-h-12`, `animate-in`.
- Visible focus on every interactive element; disabled and loading states explicit; status never by color alone.
- Motion short and purposeful with `motion-reduce:` variants (none exist yet).
- Keep components cohesive; no abstraction for one-off UI.
