---
title: Deployment and environments
owner: DAFA Engineering
status: draft
last_verified: 2026-12-04
tags: [operations, devops, docker, deployment]
related: [backend-quickstart.md, ../specs/dockerization.md, ../adr/0014-container-setup.md, ../adr/0007-hosting-and-media-storage.md, ../architecture/system-design.md]
---

# Deployment and environments

One Docker Compose stack at the repository root ([ADR-0014](../adr/0014-container-setup.md)): `docker-compose.yml` (shared services) combined with `docker-compose.dev.yml` or `docker-compose.prod.yml`. Spec: [dockerization.md](../specs/dockerization.md).

## Services

| Service | Image | Dev | Prod |
|---|---|---|---|
| `postgres` | `postgres:17` | host port `POSTGRES_HOST_PORT` (default 5433); creates `POSTGRES_DB` + `POSTGRES_TEST_DB` | internal only, `restart: unless-stopped` |
| `redis` | `redis:7` (append-only) | host port `REDIS_HOST_PORT` (default 6380), no password | internal only, `requirepass` from `REDIS_PASSWORD` |
| `migrate` | backend image | `npm run migrate:latest` (TypeScript migrations) | compiled migrations: `knex migrate:latest --knexfile dist/lib/knex/knexConfig.js` |
| `backend` | `backend/Dockerfile` | `dev` target, `tsx watch`, Compose Watch sync, host port `BACKEND_HOST_PORT` (default 5000) | `prod` target, non-root, health check, `TRUST_PROXY_HOPS=1` |
| `nginx` | `nginx:1.27-alpine` | — | only service with published ports (80 → 301, 443 TLS); `/api` → backend; `/` → 503 until the frontend phase |
| `db-backup` | `postgres:17` | — | nightly `pg_dump` at `BACKUP_HOUR` UTC into the `backups` volume, kept `BACKUP_RETENTION_DAYS` |

Startup order: postgres and redis healthy → migrate exits 0 → backend (→ nginx when backend is healthy).

## Configuration files (never committed)

| File | Purpose | Template |
|---|---|---|
| `.env` (repository root) | Compose variables: `POSTGRES_*`, host ports, `BACKEND_ENV_FILE`, prod-only `REDIS_PASSWORD`, `BACKUP_*`, `BACKEND_IMAGE`/`IMAGE_TAG` | `.env.example` |
| `backend/.env.docker` (dev) / `backend/.env.production` (prod) | Backend app config inside containers; DB/Redis wiring, `TRUST_PROXY_HOPS` and migration paths are set by compose | `backend/.env.docker.example` |
| `docker/nginx/certs/origin.pem`, `origin.key` | Cloudflare Origin Certificate (prod) | `docker/nginx/certs/README.md` |

## Development

```bash
cp .env.example .env                                   # set POSTGRES_PASSWORD; change host ports if taken
cp backend/.env.docker.example backend/.env.docker     # set ACCESS_SECRET and Mailjet values

# Option A: everything in Docker, hot reload via Compose Watch
docker compose -f docker-compose.yml -f docker-compose.dev.yml up --watch

# Option B: only Postgres + Redis in Docker, backend on the host
docker compose -f docker-compose.yml -f docker-compose.dev.yml up -d postgres redis
#   then in backend/.env: DB_HOST=localhost DB_PORT=5433 REDIS_HOST=localhost REDIS_PORT=6380 (and matching user/password/db)

docker compose -f docker-compose.yml -f docker-compose.dev.yml logs -f backend
docker compose -f docker-compose.yml -f docker-compose.dev.yml down        # keeps data
```

`down -v` deletes the database and Redis volumes (destructive). Postgres applies `POSTGRES_USER`/`POSTGRES_PASSWORD` only when its volume is first created; after changing them, recreate the volume.

Integration tests against the container test database: point `backend/.env.test` at `localhost:5433` / `POSTGRES_TEST_DB` (or override `DB_*`/`REDIS_*` on the command line) and run `npm run test:integration`.

## Production (one VPS behind Cloudflare)

1. Install Docker Engine + Compose plugin; open only 22 (SSH key), 80, 443.
2. Copy the repository; create `.env` (with `REDIS_PASSWORD`, `BACKUP_HOUR`, `BACKUP_RETENTION_DAYS`, `BACKEND_ENV_FILE=./backend/.env.production`) and `backend/.env.production` (`NODE_ENV=production`, real secrets, production `CORS_ORIGINS`).
3. Cloudflare: create an Origin Certificate, save as `docker/nginx/certs/origin.pem` / `origin.key`; set SSL mode **Full (strict)**.
4. **Before going live:** add `set_real_ip_from` lines for Cloudflare's IP ranges (https://www.cloudflare.com/ips/) in `docker/nginx/nginx.conf`, otherwise client IPs (rate limits, logs) are Cloudflare's.
5. Start: `docker compose -f docker-compose.yml -f docker-compose.prod.yml up -d --build`.
6. Verify: `curl https://<domain>/api/health` → 200; `docker compose … ps` shows all services healthy/running.

Placeholders `TODO(D19)`: image registry (`BACKEND_IMAGE`/`IMAGE_TAG`, today images are built on the server), domain, offsite backup copy.

## Backups and restore

- Manual backup: `docker compose -f docker-compose.yml -f docker-compose.prod.yml exec db-backup /bin/bash /backup/backup.sh --once`
- List: `… exec db-backup ls -lh /backups`
- Restore into a new database (drill), then switch only after checking:

```bash
docker compose -f docker-compose.yml -f docker-compose.prod.yml exec postgres psql -U "$POSTGRES_USER" -d "$POSTGRES_DB" -c "CREATE DATABASE restore_check;"
docker compose -f docker-compose.yml -f docker-compose.prod.yml exec db-backup pg_restore --dbname=restore_check --no-owner /backups/<file>.dump
```

Verified on 2026-12-04 (restore drill succeeded). Monthly restore drills are part of SLO-11.

## Verification record (2026-12-04, spec AC1–AC10)

All acceptance criteria passed on Docker 28.1 / Compose 2.35: dev stack healthy with migrations applied (AC1); host backend and 22 integration tests against the container test DB (AC2, AC4); data persisted across down/up (AC3); hot reload via Compose Watch (AC5); prod image 94 MB, non-root, no `.env`/TypeScript/tests/dev deps (AC6); only nginx published, HTTPS health 200, HTTP 301, Redis password enforced (AC7); automatic restart after the process exited (AC8; Docker intentionally does not restart containers stopped/killed via the CLI); backup + restore drill (AC9); secrets git-ignored (AC10).
