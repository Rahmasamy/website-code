---
title: SLO targets
owner: DAFA Engineering
status: draft
last_verified: 2026-12-03
tags: [architecture, slo, reliability, observability]
related: [nfrs.md, system-design.md, ../adr/0007-hosting-and-media-storage.md]
---

# Service level objectives (SLOs)

Customer-facing reliability and latency targets, each with its SLI (what we measure), data source, error budget and alerts. These are internal objectives, not contractual SLAs. They derive from the NFRs in [nfrs.md](nfrs.md) and the architecture in [system-design.md](system-design.md).

## Conventions

- **Window:** rolling 30 days unless stated.
- **Good event / valid event:** 4xx responses caused by the client (validation, auth, out of stock, rate limit) are valid but **not** failures; 5xx and timeouts are failures. Health checks and admin traffic are excluded from storefront SLIs.
- **Error budget:** `(1 − target) × valid events` (or minutes for time-based SLOs). 99.5% over 30 days = **216 minutes**; 99.9% = **43 minutes**.
- **Burn-rate alerts** (multi-window): **page** when the 1 h burn rate > 14.4x (2% of the monthly budget spent in an hour) and the 5 min rate confirms; **ticket** when the 6 h burn rate > 6x. At launch traffic volumes, ratio SLIs are noisy: an alert also requires at least **50 valid events** in the window, and time-based probes are the primary signal.
- **Data sources today:** backend request logs (`statusCode`, `durationMs`, `path`, `correlationId`) and `GET /api/health`. Planned: uptime probe, CDN analytics, real-user monitoring (RUM), central logs (tooling choice D19). SLOs marked *Measurement pending* cannot be reported until their source exists.

## SLO table

| ID | Journey / service | SLI (good ÷ valid) | Measurement source | Target | Window | Error budget | Page alert | Ticket alert | Owner | Depends on | Status |
|---|---|---|---|---|---|---|---|---|---|---|---|
| SLO-01 | Storefront availability | Successful probe checks of homepage + one box page ÷ all checks (1 per min, 2 regions) | External uptime probe | **99.5%** (launch) → 99.9% (10x) | 30 d | 216 min (launch) | 3 consecutive failed checks from 2 regions | Budget < 50% remaining | DevOps | Cloudflare, nginx, Next.js, backend | Measurement pending (probe not set up) |
| SLO-02 | API availability | `/api/*` responses not 5xx ÷ all valid `/api/*` requests (excl. health, admin) | Request logs | **99.5%** → 99.9% | 30 d | 0.5% of requests | 1 h burn > 14.4x and ≥ 50 events | 6 h burn > 6x | Backend | PostgreSQL, Redis | Measurable from logs; aggregation pending |
| SLO-03 | Catalog read latency | Catalog/box/collection GET requests with `durationMs` < 200 ms ÷ all such requests | Request logs | **95%** < 200 ms and **99%** < 1 s | 30 d | 5% slower than 200 ms | p95 > 400 ms for 15 min | p95 > 200 ms for 24 h | Backend (Catalog) | Redis cache, PostgreSQL indexes | Planned (endpoints not built) |
| SLO-04 | Checkout latency | `POST /api/checkout/quote` and `POST /api/orders` with `durationMs` < 800 ms ÷ all | Request logs | **95%** < 800 ms and **99%** < 2 s | 30 d | 5% slower than 800 ms | p99 > 3 s for 10 min | p95 > 800 ms for 24 h | Backend (Orders) | PostgreSQL locks, Inventory | Planned |
| SLO-05 | Order placement success | Valid `POST /api/orders` attempts that create an order or return a correct business 4xx (out of stock, validation) ÷ all valid attempts (5xx/timeouts = bad) | Request logs | **99.9%** | 30 d | 1 failed order per 1,000 attempts | Any 2 failures within 15 min, or 1 h burn > 14.4x | 6 h burn > 6x | Backend (Orders) | PostgreSQL, Inventory, Pricing | Planned |
| SLO-06 | Stock correctness (no oversell) | Daily reconciliation runs with zero discrepancies (`sum(stock_movements) = quantity_available`, no negative stock, no order beyond stock) ÷ all runs | Scheduled reconciliation job | **100%** | 30 d | 0: any discrepancy is an incident | Any discrepancy | — | Backend (Inventory) | Inventory ledger | Planned |
| SLO-07 | Sign-in | `POST /api/auth/login` requests not 5xx ÷ valid requests; and `durationMs` < 500 ms | Request logs | **99.5%** success; **95%** < 500 ms | 30 d | 0.5% failed; 5% slow | 1 h burn > 14.4x | p95 > 500 ms for 24 h | Backend (Identity) | PostgreSQL, Redis (rate limit) | Measurable from logs; aggregation pending |
| SLO-08 | Page experience (Core Web Vitals) | Page views meeting LCP < 2.5 s, INP < 200 ms, CLS < 0.1 ÷ all page views (mobile) | RUM (field data) | **75%** of page views meet all three | 28 d | 25% | — | Weekly p75 regression on any vital | Frontend | CDN, image optimization | Measurement pending (RUM tool) |
| SLO-09 | Order confirmation email | Confirmation emails accepted by the email provider within 5 min of order commit ÷ orders placed with an email | Application logs (send result) | **99%** | 30 d | 1 email per 100 | ≥ 5 consecutive send failures | 6 h failure rate > 5% | Backend (Notifications) | Mailjet | Planned |
| SLO-10 | Password reset email | Reset emails accepted by provider within 2 min ÷ reset requests for existing accounts | Application logs | **99%** | 30 d | 1 per 100 | ≥ 5 consecutive send failures | 6 h failure rate > 5% | Backend (Identity) | Mailjet | Measurable after send-result logging is added |
| SLO-11 | Backup freshness | Days with a successful, restorable nightly backup ÷ days | Backup job logs + monthly restore drill | **100%** | 30 d | 0: a missed backup is an incident | Backup job failure | Restore drill failure | DevOps | Object storage | Planned |
| SLO-12 | Admin operations availability | `/api/admin/*` responses not 5xx ÷ valid admin requests | Request logs | **99%** | 30 d | 1% | — (business hours ticket only) | 6 h burn > 6x | Backend | PostgreSQL | Planned |

## Error budget policy

| Budget remaining (30 d) | Action |
|---|---|
| > 50% | Normal feature work and releases |
| 25% to 50% | Review recent incidents; prioritize reliability fixes for the affected journey in the next sprint |
| < 25% | Freeze risky releases for the affected service (schema changes, dependency upgrades); only fixes and low-risk changes |
| Exhausted | Release freeze for the affected service until budget recovers or a written exception is approved; postmortem required |
| SLO-06 or SLO-11 breached | Incident immediately, regardless of budget: stop order intake if overselling is possible; take a manual backup |

## Peak-period targets (Mother's Day, Ramadan/Eid, campaigns)

During announced peak windows the same SLOs apply; in preparation:
- Load test at 20x average one week before (NFR-SCAL-02); confirm CDN cache hit ratio ≥ 80% on public pages.
- Freeze non-essential deploys 48 h before and during the window.
- Check stock levels and low-stock thresholds for featured boxes; verify reconciliation (SLO-06) passes the day before.
- Have an on-call owner for the window with the runbook (rollback, cache purge, read-only mode for checkout if inventory integrity is at risk).

## Reviewing SLOs

Review targets monthly for the first three months after launch, then quarterly. Targets are tightened (e.g. 99.5% → 99.9%) only after the infrastructure step that supports them ([ADR-0007](../adr/0007-hosting-and-media-storage.md) growth path) and at least one month of measured data meeting the new target.
