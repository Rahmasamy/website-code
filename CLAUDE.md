# DAFA: Shared Project Instructions

DAFA (دفا) is a premium online brand for curated baby and mother essentials, sold as ready-made gift boxes and individual products, starting in Egypt. Positioning: premium, elegant, trustworthy, gift-worthy and practical. **Luxury presentation never outranks product safety, usefulness or honest product information.**

This file holds only the rules shared by both apps. Each app has its own track-specific instructions with the same section layout:

| Path | What it is | Track instructions |
|---|---|---|
| `backend/` | Express 5 + TypeScript modular monolith, Knex + PostgreSQL, Redis, Jest | [`backend/CLAUDE.md`](backend/CLAUDE.md) |
| `frontend/` | Next.js 16 App Router, React 19, Tailwind 3, Arabic-first (RTL), Vitest + Playwright | [`frontend/CLAUDE.md`](frontend/CLAUDE.md) |
| `docs-hub/` | Shared product and architecture docs, plus `docs-hub/backend/` and `docs-hub/frontend/` | [`docs-hub/INDEX.md`](docs-hub/INDEX.md) |
| `.claude/` | Agents, skills and slash commands for both tracks (names say `backend` or `frontend`) | — |

The two apps are separate npm projects; run commands inside each. The repository is not yet connected to GitHub.

## Workflow: one flow, two tracks

```
/brainstorm → /construct-spec → approval      (shared: one spec with Backend and Frontend parts)
     Backend track                 Frontend track
     /backend-system-design        /frontend-system-design
     /develop-backend              /develop-frontend
     /write-backend-tests          /write-frontend-tests
     /manual-backend-qa            /manual-frontend-qa
     /review-backend               /review-frontend (+ /review-accessibility, /review-performance)
     /update-backend-docs          /update-frontend-docs
/develop-feature-e2e runs both tracks with every approval gate (backend first, then frontend)
```

Agents are mirrored too: `flow-backend-*` and `flow-frontend-*` (architect, implementer, test author, QA, code reviewer, docs updater), plus specialist reviewers. Shared agents: `flow-spec-author`, `flow-product-catalog-reviewer`.

## Shared architecture rules

- Backend: one deployable modular monolith, one PostgreSQL database, no microservices ([ADR-0001](docs-hub/adr/0001-modular-monolith.md)).
- Frontend: preserve the existing folder structure; server components by default ([ADR-0009](docs-hub/adr/0009-preserve-existing-frontend-structure.md), [ADR-0010](docs-hub/adr/0010-nextjs-rendering-conventions.md)).
- The backend is authoritative for prices, stock, permissions and order validation. The frontend never trusts its own totals.
- The API contract lives in [`docs-hub/architecture/api-design.md`](docs-hub/architecture/api-design.md) (implemented) and [`docs-hub/architecture/system-design.md`](docs-hub/architecture/system-design.md) §3 (planned URLs). Neither side invents endpoints or fields.

## Documentation lookup order

1. This file, then the track's `CLAUDE.md`.
2. [`docs-hub/INDEX.md`](docs-hub/INDEX.md) and the docs for the area you touch (`docs-hub/backend/`, `docs-hub/frontend/`, `docs-hub/product/`, `docs-hub/architecture/`).
3. The relevant skill in `.claude/skills/`.
4. The existing code next to the change. Code is the source of truth; if docs disagree, say so and fix the docs.

## Product trust and safety (non-negotiable, both tracks)

- Never invent product specifications, materials, certifications, safety or health claims, suppliers, prices, stock, ratings, reviews, availability or delivery promises. Unknown stays unknown.
- Never claim authentic, certified, organic, natural, hypoallergenic, BPA-free or "medically approved" without verified evidence.
- Age stages are merchandising filters, not medical guarantees. Manufacturer guidance and warnings win. Feeding readiness is not determined by age alone. Never present loose blankets, pillows or plush items as safe for infant sleep.
- Breastfeeding products are always optional and described neutrally.
- AI-drafted content stays a draft with source references until a human approves it.
- Skills: `baby-product-safety-review`, `brand-content-integrity`. Docs: [`docs-hub/product/age-stage-guidelines.md`](docs-hub/product/age-stage-guidelines.md).

## Security and privacy (both tracks)

- Authorization is enforced by the backend; hidden UI is never authorization.
- Secrets live only in `.env` files that are never committed or read by agents. No secrets in `NEXT_PUBLIC_*` variables.
- No passwords, tokens, OTPs, addresses or gift messages in logs, analytics or browser storage. No real customer data in tests, fixtures or seeds.

## Approval gates

Stop and ask before: changing architecture, module ownership or the frontend folder structure; adding a dependency, library or external skill; changing an existing table; changing an approved spec; or any destructive, outward-facing or irreversible command (DB reset, commit, push, deploy). Ask one focused question at a time when a business decision is missing.

## Definition of done (both tracks)

- Matches the approved spec and the track's conventions; folder structures preserved.
- Validation and authorization in place; product facts and safety claims verified.
- The track's checks pass and were actually run (listed in each track's `CLAUDE.md`).
- Docs and API contract updated.
- Final report lists changed files, checks executed with real results, and known limitations. Never claim a check passed without running it.
