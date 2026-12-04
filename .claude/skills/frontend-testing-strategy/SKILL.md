---
name: frontend-testing-strategy
description: How DAFA frontend tests are structured and run - Vitest + Testing Library (jsdom) for unit/component tests, Playwright for end-to-end journeys on mobile and desktop, plus typecheck, build and manual accessibility checks. Use when writing, running or planning frontend tests.
---

# Frontend testing strategy

Reference: `docs-hub/quality/frontend-testing-strategy.md`. Mirror of `backend-testing-strategy`.

## Layers and commands (run in `frontend/`)

| Layer | Tool | Location | Command |
|---|---|---|---|
| Typecheck | `tsc` | whole project | `npm run typecheck` |
| Lint | ESLint | — | **not configured** (empty `eslint.config.mjs`, ESLint not installed): report as skipped |
| Unit | Vitest | `src/test/unit/*.test.ts` | `npm test` |
| Component | Vitest + Testing Library + jest-dom (jsdom) | `src/test/component/*.test.tsx` | `npm test` (watch: `npm run test:watch`) |
| End-to-end | Playwright (`mobile-chrome` Pixel 7, `desktop-chrome`; locale `ar-EG`) | `e2e/*.spec.ts` | `npm run test:e2e` (reuses or starts `next dev` on port 3000; needs `npx playwright install chromium` once) |
| Build | Next.js | — | `npm run build` |
| Accessibility | role/label queries + keyboard tests; manual screen-reader pass | tests + checklist | — |

Config: `vitest.config.mts` (aliases mirror tsconfig, setup `src/test/setup.ts`), `playwright.config.ts`.

## Component test template

```tsx
import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button } from "@/shared/components/common/Buttons/Button";

describe("Button", () => {
  it("calls onClick", async () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>أضيفي للسلة</Button>);
    await userEvent.click(screen.getByRole("button", { name: "أضيفي للسلة" }));
    expect(onClick).toHaveBeenCalledOnce();
  });
});
```

## Rules

- Query by role, label and text the user sees; avoid test IDs unless there is no accessible handle.
- Test behavior and states (loading, empty, error, success, disabled), not implementation details or Tailwind classes (except deliberate design contracts such as button padding).
- E2E journeys assert roles and flows, not mock prices or copy that will change. Mock only documented API responses (Playwright `page.route`) once the contract exists.
- Journeys to cover as features land: browse collections, filter by age stage, product detail, box contents, personalize a box, add/remove/update cart, unavailable product, checkout up to the integration boundary, order confirmation, order history, Arabic/RTL.
- Report real results; never weaken assertions to pass. Existing suites: `InputOtp.test.tsx`, `Button.test.tsx`, `e2e/storefront.spec.ts`.
