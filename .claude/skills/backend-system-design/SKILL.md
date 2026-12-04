---
name: backend-system-design
description: Interactive backend and system-wide design session for DAFA - module boundaries, data model, inventory, cart, checkout, integrations, storage, caching, permissions, capacity, hosting. Decisions are recorded as ADRs. User-invoked as /backend-system-design <topic>.
disable-model-invocation: true
argument-hint: <design topic, e.g. "gift box stock model">
---

# /backend-system-design

**Purpose and scope:** backend and system-wide design decisions and documentation only (the frontend equivalent is `/frontend-system-design`). **May edit:** `docs-hub/` (ADRs, architecture docs, module docs, decisions log). **Must not:** implement features or change application code.

**Input:** `$ARGUMENTS` (topic): module boundaries, catalog and box modeling, stock and box component inventory, cart persistence, checkout consistency, payment/shipping integrations, image storage, notifications, caching, admin permissions, capacity, hosting and DevOps.

**Read first:** `CLAUDE.md`, `backend/CLAUDE.md`, `docs-hub/architecture/*.md` (system design, NFRs, SLOs), `docs-hub/adr/`, the decisions log in `docs-hub/product/product-requirements.md`, and the relevant skills (`modular-monolith-boundaries`, `inventory-consistency`, `pricing-and-money`, `gift-box-composition`, `order-lifecycle`). Use `flow-backend-architect` for analysis.

**Steps (inline, interactive):**
1. Inspect the existing implementation related to the topic and summarize what exists today, with file references.
2. Ask **one focused question at a time** about the business facts you need.
3. Where a real decision exists, present **2 to 3 options** with trade-offs: complexity, cost, maintainability, performance, security, business impact.
4. **Recommend one** option and explain why.
5. **Wait for the user's decision.**
6. Record the approved decision as a new ADR `docs-hub/adr/NNNN-<slug>.md` (context, decision, consequences, status Accepted, date) and mark it decided in the decisions log.
7. Update `module-boundaries.md`, `data-model.md`, `api-design.md`, `system-design.md` as affected; for a newly approved module create `docs-hub/backend/<module>/<module>.md`. Add new docs to `docs-hub/INDEX.md`. If the decision affects the frontend, note it for `/frontend-system-design`.

**Rules:** microservices are never the default; a change to the modular monolith needs evidence and explicit approval. Never invent providers, policies or product facts.

**Output:** the ADR and doc changes, plus a chat summary of decisions made and questions still open.
