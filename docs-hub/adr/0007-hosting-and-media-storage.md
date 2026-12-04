---
title: "ADR-0007: VPS with Docker Compose, Cloudflare and S3-compatible media storage"
owner: DAFA Engineering
status: approved
last_verified: 2026-12-03
tags: [adr, devops, infrastructure]
related: [../architecture/system-design.md, 0001-modular-monolith.md]
---

# ADR-0007: VPS with Docker Compose, Cloudflare and S3-compatible media storage

- **Status:** Accepted (2026-12-03) · decides D9 and D15
- **Deciders:** Project owner

## Decision

- **Production runs on one Linux VPS** with Docker Compose: `nginx` (TLS termination/reverse proxy), `backend` (Express), `frontend` (Next.js), `postgres`, `redis`. Next.js may instead run on a managed frontend platform without changing the backend.
- **Cloudflare** in front for DNS, TLS, CDN caching of static assets and public pages, WAF/bot protection and edge rate limiting during traffic spikes.
- **Media** (product, box and content images) is stored in an **S3-compatible object store** (provider chosen at deploy time, e.g. Cloudflare R2 or AWS S3) and served through the CDN. Admin uploads go through the backend, which validates type and size and stores only the object key in the database.
- **Backups:** nightly `pg_dump` to object storage with retention, plus a tested restore procedure. Redis is not backed up (not a source of truth).
- **CI/CD:** a pipeline runs typecheck, unit and integration tests and builds images on every change, and deploys tagged images to the VPS (pipeline service chosen when the repository is connected to GitHub).

## Consequences

- Low cost and simple operations at launch; one server is a single point of failure, mitigated by backups, monitoring and a documented rebuild.
- The backend is stateless (JWT cookies, rate limits and idempotency in Redis), so the growth path is: managed PostgreSQL → two or more backend instances behind a load balancer → PgBouncer, without code changes.
- Image storage is provider-neutral behind a `pkg/storage` adapter interface.
