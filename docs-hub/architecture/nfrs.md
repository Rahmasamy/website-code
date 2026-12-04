---
title: Non-functional requirements (NFRs)
owner: DAFA Engineering
status: draft
last_verified: 2026-12-03
tags: [architecture, nfr, quality]
related: [system-design.md, slo-targets.md, ../quality/backend-testing-strategy.md, ../adr/0007-hosting-and-media-storage.md]
---

# Non-functional requirements

Measurable quality requirements for DAFA. Each row says how it is measured, the target at launch and at the 10x design target ([system-design.md, section 2](system-design.md#2-capacity-and-estimations)), how it is verified, and whether today's code meets it. User-facing reliability and latency targets with error budgets are in [slo-targets.md](slo-targets.md).

**Status:** **Met** (implemented and verified in code today) · **Partial** (some parts implemented) · **Planned** (designed, not built) · **Pending** (needs a decision, see the [decisions log](../product/product-requirements.md#open-decisions-log)).

## Performance and scalability

| ID | Requirement | Metric | Target at launch | Target at 10x | Verified by | Layer / owner | Related risk | Status |
|---|---|---|---|---|---|---|---|---|
| NFR-PERF-01 | Storefront pages load fast on mobile | Largest Contentful Paint, p75, 4G mobile | < 2.5 s | < 2.5 s | Lighthouse in CI on key pages; field data (RUM) after launch | Frontend + CDN | Bottlenecks #1, #2 | Planned |
| NFR-PERF-02 | Pages stay responsive to input | Interaction to Next Paint, p75 | < 200 ms | < 200 ms | Lighthouse / RUM | Frontend | — | Planned |
| NFR-PERF-03 | Layout does not jump | Cumulative Layout Shift, p75 | < 0.1 | < 0.1 | Lighthouse / RUM | Frontend | — | Planned |
| NFR-PERF-04 | Catalog reads are fast | Server time p95 / p99 for `GET /api/products`, `/boxes`, `/collections` | p95 < 200 ms, p99 < 1 s | same | `durationMs` in request logs; load test | Backend (Catalog, Gift Boxes) | #4, #6 | Planned |
| NFR-PERF-05 | Checkout is fast | Server time p95 / p99 for `POST /api/checkout/quote`, `POST /api/orders` | p95 < 800 ms, p99 < 2 s | same | Request logs; load test with concurrent orders | Backend (Orders) | #3 | Planned |
| NFR-PERF-06 | Auth is fast despite password hashing | `POST /api/auth/login` server time p95 | < 500 ms (bcrypt cost 12) | same | Request logs | Backend (Identity) | — | Partial (bcrypt cost configurable; not measured) |
| NFR-SCAL-01 | Handle normal and peak load | Sustained API requests/s at < 1% errors | 5 req/s | 30 req/s | Load test (k6 or similar) against staging | Whole stack | #1, #5 | Planned |
| NFR-SCAL-02 | Survive campaign spikes | Burst traffic vs normal average, for several hours | 20x average | 20x of 10x (~100 req/s bursts) | Spike test; Cloudflare cache hit ratio ≥ 80% on public pages | CDN + cache + backend | #1, #3, #9 | Planned |
| NFR-SCAL-03 | Grow without a rewrite | Backend instances that can run behind a load balancer | 1 | ≥ 2 | Architecture review: no in-memory state (sessions in cookies, limits/idempotency in Redis) | Backend | #5, #7 | Met (stateless design) |
| NFR-SCAL-04 | Media never loads the origin server | Share of image bytes served by CDN | ≥ 95% | ≥ 95% | CDN analytics | Object storage + CDN | #2 | Planned |
| NFR-SCAL-05 | Database stays small and fast | DB size; slow queries | < 5 GB; no query > 200 ms at p95 | same | `pg_stat_statements`, slow-query log | PostgreSQL | #6, #14 | Planned |

## Availability and reliability

| ID | Requirement | Metric | Target at launch | Target at 10x | Verified by | Layer / owner | Related risk | Status |
|---|---|---|---|---|---|---|---|---|
| NFR-AVL-01 | Storefront and API are available | Monthly availability (see SLO-01, SLO-02) | 99.5% | 99.9% (after moving to managed DB + 2 instances) | Uptime probe on `/api/health` and homepage every 1 min | Whole stack | #7 | Partial (health endpoint built; probe not set up) |
| NFR-AVL-02 | Health reflects real dependencies | Health endpoint checks DB and Redis; 503 when either is down | Required | Required | Integration test `GET /api/health` | Backend (platform) | #7, #8 | Met |
| NFR-REL-01 | Recover from server loss | Recovery time objective (RTO) | ≤ 4 h | ≤ 1 h | Quarterly rebuild drill from compose file + backup | DevOps | #7 | Planned |
| NFR-REL-02 | Limit data loss | Recovery point objective (RPO) | ≤ 24 h (nightly dump) | ≤ 15 min (managed DB with point-in-time recovery) | Monthly restore drill into staging | DevOps | #7 | Planned |
| NFR-REL-03 | Backups are reliable | Nightly backup success rate; retention | 100%; 30 days | same | Backup job alert on failure | DevOps | #7 | Partial (nightly backup service + verified restore drill; offsite copy pending D19) |
| NFR-REL-04 | Deploys do not break service | Failed-deploy rollback time; downtime per deploy | < 10 min rollback; < 30 s restart | zero-downtime (2 instances) | CD pipeline health check + previous image kept | DevOps | #11 | Planned |
| NFR-REL-05 | Graceful shutdown | In-flight requests finish; DB and Redis closed; forced exit after timeout | 10 s timeout | same | Code review of `server.ts` | Backend | #11 | Met |
| NFR-REL-06 | Dependency failures degrade gracefully | Redis down: rate limits fail open, strict idempotency fails closed; email failure never blocks an order | Required | Required | Integration tests; code review | Backend | #8, #10 | Partial (limits and idempotency built; orders not built) |

## Data integrity and consistency

| ID | Requirement | Metric | Target at launch | Target at 10x | Verified by | Layer / owner | Related risk | Status |
|---|---|---|---|---|---|---|---|---|
| NFR-DATA-01 | Never oversell | Orders accepted beyond available stock | 0 | 0 | Concurrency integration test; daily reconciliation (`sum(stock_movements) = quantity_available`, no negatives) | Inventory, Orders | #3 | Planned |
| NFR-DATA-02 | Orders are immutable records | Order lines unchanged after catalog edits | 100% | 100% | Integration test editing product/box after an order | Orders | — | Planned |
| NFR-DATA-03 | Money is exact | Floating-point money operations | 0 (integer minor units only) | 0 | Code review; unit tests on rounding | Pricing, Orders | — | Planned |
| NFR-DATA-04 | No duplicate orders on retry | Duplicate orders from the same `Idempotency-Key` | 0 | 0 | Integration test replay | Orders | #3 | Partial (middleware built and tested on password reset) |
| NFR-DATA-05 | Server is the source of truth for prices | Client-submitted prices/totals used | Never | Never | Integration test with tampered body | Pricing, Orders | — | Planned |
| NFR-DATA-06 | Schema changes are safe | Migrations in raw SQL, reversible, backward compatible; no column defaults | Required | Required | Review with skill `write-migration`; CI runs migrations on a fresh DB | Backend | #11 | Met (conventions in place) |

## Security and privacy

| ID | Requirement | Metric | Target at launch | Target at 10x | Verified by | Layer / owner | Related risk | Status |
|---|---|---|---|---|---|---|---|---|
| NFR-SEC-01 | Authorization enforced on the server | Protected endpoints without `authenticate`/`authorize` or ownership check | 0 | 0 | Code review (`flow-backend-code-reviewer`); 401/403/404 tests per endpoint | Backend | — | Met for built endpoints |
| NFR-SEC-02 | Brute force and abuse limited | Rate limits on login, password reset, order placement, guest tracking | Login/reset: 5 per 15 min per IP+email | same + edge limits | Integration test (429 + `Retry-After`) | Backend + Cloudflare | #9 | Partial (login/reset built) |
| NFR-SEC-03 | Credentials stored safely | Password hashing; OTP storage | bcrypt (cost from config); OTP SHA-256, single use, constant-time compare | same | Unit tests; code review | Identity | — | Met |
| NFR-SEC-04 | Tokens not exposed to scripts | JWTs only in httpOnly, SameSite cookies; `secure` in production | Required | Required | Integration test (no tokens in body) | Identity | — | Met |
| NFR-SEC-05 | Secrets never in git or images | Secrets found in repository or images | 0 | 0 | `.gitignore` for all `.env*` except example; secret scanning in CI | DevOps | — | Partial (ignore rules done; CI scanning planned) |
| NFR-SEC-06 | Config validated at startup | App starts with a missing/invalid variable | Never | Never | Startup check in `lib/config/env.ts` | Backend | — | Met |
| NFR-SEC-07 | Common web attacks mitigated | Security headers, CORS allow-list, body size limit, input validation with unknown-field rejection | Required | Required + WAF | Code review; tests for validation | Backend + Cloudflare | #9 | Met (backend); WAF planned |
| NFR-SEC-08 | Uploads are safe | Type checked by content, size limit, private bucket, keys not paths | Required | Required | Integration tests on upload endpoint | Backend (media) | — | Planned |
| NFR-SEC-09 | Dependencies kept patched | Known high/critical vulnerabilities in production deps | 0 open > 14 days | same | `npm audit` in CI; monthly update | DevOps | — | Planned |
| NFR-PRIV-01 | No personal data in logs | Passwords, tokens, OTPs, addresses, gift messages in logs | 0 | 0 | Logger redaction + review; request bodies never logged | Backend | — | Met (redaction + no body logging) |
| NFR-PRIV-02 | Guest tracking does not leak data | Phone and address on tracking page | Masked | Masked | Integration test | Orders | — | Planned |
| NFR-PRIV-03 | Data minimization | Personal fields collected beyond fulfillment needs | 0 | 0 | Spec review | Product + Backend | — | Planned |
| NFR-PRIV-04 | No real customer data outside production | Real data in tests, seeds, staging | 0 | 0 | Review; fake-data seeds | All | — | Met (tests use invented data) |

## Observability and operability

| ID | Requirement | Metric | Target at launch | Target at 10x | Verified by | Layer / owner | Related risk | Status |
|---|---|---|---|---|---|---|---|---|
| NFR-OBS-01 | Structured, production-grade logs | JSON lines with ISO UTC timestamp, level, service, message, metadata; no emojis | 100% of log lines | same | Smoke test of log output | Backend | — | Met |
| NFR-OBS-02 | Requests are traceable | Log lines carrying a correlation ID; ID returned in `X-Correlation-Id` | 100% within a request | same | Integration test; log inspection | Backend | — | Met |
| NFR-OBS-03 | Errors logged with context | Error logs with stack, route, status, code, correlation ID | 100% | same | Code review of `errorHandler` | Backend | — | Met |
| NFR-OBS-04 | Problems are noticed quickly | Time from outage to alert | < 5 min | < 2 min | Uptime probe + alert routing test | DevOps | #7 | Planned |
| NFR-OBS-05 | Logs are searchable centrally | Log retention and search | Docker logs on server, 14 days | Central log service, 30 days | Pending tool choice (D19) | DevOps | — | Pending |
| NFR-OBS-06 | Business health visible | Orders/day, stale unconfirmed orders, low stock, failed emails | Admin views | + dashboard | Admin features | Orders, Inventory | #13 | Planned |

## Maintainability, usability and compatibility

| ID | Requirement | Metric | Target at launch | Target at 10x | Verified by | Layer / owner | Related risk | Status |
|---|---|---|---|---|---|---|---|---|
| NFR-MNT-01 | Module boundaries respected | Cross-module repository/table access | 0 | 0 | Skill `modular-monolith-boundaries`; code review | Backend | — | Met |
| NFR-MNT-02 | Business rules are tested | Spec rules without a test | 0 | 0 | `/write-backend-tests` rule-to-test mapping | All | — | Partial (auth covered) |
| NFR-MNT-03 | Code passes checks | Typecheck, unit tests, build on every change | 100% | 100% | CI | All | #11 | Partial (passing locally; CI planned; backend lint config missing) |
| NFR-MNT-04 | Docs match code | Docs with `last_verified` older than the last change in their area | 0 at release | 0 | `/update-backend-docs`; doc link/frontmatter validation | All | — | Partial |
| NFR-ACC-01 | Accessible storefront and admin | WCAG 2.1 level | AA | AA | Lighthouse accessibility ≥ 90; manual keyboard and screen-reader checks | Frontend | — | Planned |
| NFR-L10N-01 | Arabic-first, RTL-correct | Pages with RTL layout defects | 0 | 0 | Manual QA at 360/390/768 px | Frontend | — | Partial (RTL root set; logical properties not enforced everywhere) |
| NFR-L10N-02 | Bilingual content model | Published items missing Arabic fields | 0 | 0 | Publish validation | Catalog, Content | — | Planned |
| NFR-COMP-01 | Works on customers' devices | Supported browsers | Last 2 versions of Chrome, Safari (iOS), Samsung Internet, Edge, Firefox | same | Manual QA matrix | Frontend | — | Planned |
| NFR-COST-01 | Infrastructure cost stays proportional | Monthly infrastructure cost vs orders | One VPS + free/low CDN tiers | Scale components only when an SLO is at risk | Monthly review | DevOps | — | Planned |
