---
name: brainstorm
description: Explore a DAFA feature idea or problem with the user before any spec or code - clarify the goal, users, constraints and options. User-invoked as /brainstorm <idea>.
disable-model-invocation: true
argument-hint: <feature idea or problem>
---

# /brainstorm

**Scope:** thinking and discussion only. Do not create or edit files, do not write code.

**Input:** `$ARGUMENTS` (the idea). If empty, ask what to explore.

**Read first:** `CLAUDE.md`, `docs-hub/product/product-vision.md`, `docs-hub/product/product-requirements.md` (status table and open decisions log), and the docs for the area (catalog, boxes, age stages, architecture). Glance at existing code the idea touches so options are grounded in reality.

**Steps:**
1. Restate the idea in one or two sentences and name who benefits (guest, customer, gift buyer, admin).
2. Ask **one focused question at a time** until goal, users, success measure and hard constraints are clear. Stop asking when you can propose options.
3. Present 2 to 3 approaches with trade-offs (customer value, complexity, risk, safety/trust impact, dependencies on open decisions D1 to D16, effect on module boundaries).
4. Recommend one and say why. Flag anything that would require inventing product facts, policies or providers; those become open questions.
5. Close with: the agreed direction, MVP vs later, open questions, and the next step (`/construct-spec <feature>`).

**Output:** a short summary in chat (no files).

**Gate:** wait for the user to confirm the direction before suggesting `/construct-spec`.
