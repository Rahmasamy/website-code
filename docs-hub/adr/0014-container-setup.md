---
title: "ADR-0014: Container setup (compose base + dev/prod overlays, Postgres 17, Redis 7, Cloudflare origin TLS)"
owner: DAFA Engineering
status: approved
last_verified: 2026-12-04
tags: [adr, devops, docker]
related: [0007-hosting-and-media-storage.md, ../specs/dockerization.md, ../architecture/system-design.md]
---

# ADR-0014: Container setup

- **Status:** Accepted (2026-12-04)
- **Deciders:** Project owner
- **Refines:** ADR-0007 (VPS + Docker Compose + Cloudflare)

## Decision

1. **One compose stack at the repository root** (`website-code/`): `docker-compose.yml` (shared services), `docker-compose.dev.yml` (development overlay), `docker-compose.prod.yml` (production overlay). Rejected: compose profiles in one file (dev/prod settings mixed) and per-app compose files (contradicts the single-stack design).
2. **Versions:** PostgreSQL **17** and Redis **7**, identical in development and production; Node.js image matching the project's Node major (26, Debian slim, because `bcrypt` is native).
3. **Development:** containers publish PostgreSQL on host port **5433** and Redis on **6380** so they coexist with natively installed services; the backend can run in a container (hot reload) or on the host against the containers.
4. **Production TLS:** Cloudflare terminates public TLS; nginx on the VPS presents a **Cloudflare Origin Certificate** (Full strict). Only nginx publishes ports; PostgreSQL and Redis are never exposed.
5. **Secrets** live in git-ignored env files on each machine; never in images, compose files or the repository.
6. Server provider, image registry, domain and offsite backup storage remain open (D19) and appear as marked placeholders.

## Consequences

- One command starts the full development environment; production reuses the same images and service definitions.
- The backend production image must run migrations from compiled JavaScript (no `tsx` in production).
- A frontend image (Next.js standalone output) is added in the frontend phase.
