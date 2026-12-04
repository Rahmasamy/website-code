---
title: "ADR-0009: Preserve the existing frontend structure"
owner: DAFA Frontend
status: approved
last_verified: 2026-12-04
tags: [adr, frontend, structure]
related: [../frontend/existing-folder-structure.md, 0010-nextjs-rendering-conventions.md]
---

# ADR-0009: Preserve the existing frontend structure

- **Status:** Accepted (2026-12-04)
- **Deciders:** Project owner

## Context

The frontend already has an established layout: App Router routes in `src/app` with route groups, feature modules in `src/modules/<Feature>`, shared code in `src/shared`, thin wrappers in `src/layout`, and legacy shadcn-style placeholders in `components/ui/common`. It also contains duplicates and placeholders. AI agents tend to impose their preferred structure (`features/`, `app/(store)`, …), which would cause churn and break conventions.

## Decision

- The existing folder names, boundaries, file locations, naming conventions and import aliases are preserved exactly.
- New code goes into existing folders following the map in [existing-folder-structure.md](../frontend/existing-folder-structure.md). Canonical components are listed there; legacy duplicates are not extended.
- Creating, renaming, moving or deleting folders (including cleaning up duplicates) requires an explicit decision through `/frontend-system-design`.
- Exception approved with ADR-0011: `src/test/` and `e2e/` for the test tooling.

## Consequences

- Predictable locations for agents and contributors; no large structural diffs.
- Known duplicates and placeholders remain until a cleanup decision is made; agents must use the canonical side.
