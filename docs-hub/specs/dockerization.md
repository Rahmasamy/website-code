---
title: "Spec: Dockerization (dev and production, backend first)"
owner: DAFA Engineering
status: approved
last_verified: 2026-12-04
tags: [spec, devops, docker, backend, frontend]
related: [../adr/0014-container-setup.md, ../adr/0007-hosting-and-media-storage.md, ../architecture/system-design.md, ../operations/backend-quickstart.md]
---

# Spec: Dockerization

**Tracks:** Backend phase first (this approval); Frontend phase after a separate sign-off. Decisions: [ADR-0014](../adr/0014-container-setup.md), [ADR-0007](../adr/0007-hosting-and-media-storage.md).

---

## Shared

### 1. Problem and value

Development depends on natively installed PostgreSQL and Redis with hand-made databases; there is no reproducible way to run the stack, and no production packaging for the VPS target (ADR-0007). Containers give one-command, identical environments and the deployable artifacts for production.

### 2. Actors and stories

- **Developer:** start Postgres, Redis and the backend with one command; run unit and integration tests against containers; keep data between restarts.
- **Operator (owner):** build a small, secure production image; run the production stack on one VPS behind Cloudflare; get nightly database backups.

### 3. Scope and non-goals

**In scope (backend phase):** backend Dockerfile (dev + production targets), `.dockerignore`, root compose base + dev + prod overlays, PostgreSQL 17 and Redis 7 services with health checks and volumes, init script creating dev and test databases, one-off migration service, production nginx reverse proxy with Cloudflare origin TLS, nightly backup service (local dumps), environment templates, docs.
**Frontend phase (later):** frontend Dockerfile (Next.js standalone), frontend service, nginx routing of `/` to the frontend.
**Non-goals:** Kubernetes, CI/CD pipeline and registry push (D19), offsite backup upload (D19), monitoring stack, managed databases.

### 4. Rules and invariants

1. One compose stack at the repository root: `docker-compose.yml` (shared definitions), `docker-compose.dev.yml`, `docker-compose.prod.yml`. Dev: `docker compose -f docker-compose.yml -f docker-compose.dev.yml …`; prod: `… -f docker-compose.prod.yml …`.
2. Images: `postgres:17`, `redis:7`, Node `26-bookworm-slim` for the backend, nginx stable (pinned tag). No `latest` tags.
3. **No secrets in images, compose files or git.** Compose reads non-secret wiring (service hosts, ports) from the compose files and secrets from git-ignored env files: root `.env` (database credentials used by compose) and `backend/.env.docker` (backend app config); templates `*.example` are committed.
4. The backend container receives `DB_HOST=postgres`, `DB_PORT=5432`, `REDIS_HOST=redis`, `REDIS_PORT=6379` from compose; database name, user and password come from the same root variables that create the database, so they cannot drift.
5. Health checks: PostgreSQL `pg_isready`, Redis `redis-cli ping`, backend `GET /api/health` (database + Redis).
6. Startup order: `postgres` and `redis` healthy → `migrate` completes successfully → `backend` starts. A failed migration prevents the backend from starting.
7. Data persists in named volumes (`pgdata`, `redisdata`); Redis runs with append-only persistence.
8. Development: PostgreSQL published on host port **5433**, Redis on **6380**; backend on **5000**. An init script creates the dev database and the test database (`POSTGRES_TEST_DB`) on first start.
9. Production: only nginx publishes ports (80, 443); PostgreSQL and Redis have no published ports; all services `restart: unless-stopped`; JSON log rotation; the backend runs as a non-root user from an image containing only compiled code and production dependencies.
10. Production TLS: nginx uses a Cloudflare Origin Certificate and key mounted read-only from a host path outside the repository (`docker/nginx/certs/`, git-ignored); HTTP redirects to HTTPS.
11. Backups: a `db-backup` service runs `pg_dump` nightly (02:00 server time) into a `backups` volume, compressed, keeping 30 days; restore is documented and tested once.
12. Placeholders for undecided items (registry, domain, offsite backup target) are clearly marked `TODO(D19)` and do not block local use.

### 5. Interfaces (commands and endpoints)

| Purpose | Command |
|---|---|
| Dev: infrastructure only (run the backend on the host) | `docker compose -f docker-compose.yml -f docker-compose.dev.yml up -d postgres redis` |
| Dev: full backend stack | `docker compose -f docker-compose.yml -f docker-compose.dev.yml up -d` |
| Dev: logs / stop | `… logs -f backend` / `… down` (`down -v` deletes data, destructive) |
| Run migrations manually | `… run --rm migrate` |
| Prod: build and start | `docker compose -f docker-compose.yml -f docker-compose.prod.yml up -d --build` |
| Health | `GET http://localhost:5000/api/health` (dev), `GET https://<domain>/api/health` (prod via nginx) |

### 6. Acceptance criteria

- AC1: With Docker running and env files created from the templates, the dev command starts `postgres` and `redis` healthy, runs `migrate`, and `GET http://localhost:5000/api/health` returns 200 with both dependencies `up`.
- AC2: Running the backend on the host with `DB_PORT=5433` and `REDIS_PORT=6380` also passes the health check (infrastructure-only mode).
- AC3: Data survives `down` + `up` (without `-v`).
- AC4: The integration test suite passes against the containerized test database.
- AC5: Code changes in `backend/src` reload the containerized dev backend without rebuilding the image.
- AC6: The production image runs as a non-root user, contains no `.env` files, tests or TypeScript sources, and has no dev dependencies; its size is reported.
- AC7: The production stack publishes only ports 80/443; `GET /api/health` through nginx returns 200; PostgreSQL and Redis are unreachable from the host.
- AC8: Killing the backend container in production restarts it automatically.
- AC9: The backup service writes a compressed dump; restoring it into an empty database succeeds (documented procedure).
- AC10: No secrets appear in any committed file (`git`-ignored env files and certificates).

### 7. Assumptions and open questions

- Assumed: production runs the same compose files on one Linux VPS (ADR-0007); Cloudflare in front.
- Open (D19, placeholders): VPS provider and size, image registry, domain, offsite backup storage.
- The production nginx config initially routes only `/api`; `/` returns 503 until the frontend phase adds the frontend service.

---

## Backend part

### Files

| File | Purpose |
|---|---|
| `backend/Dockerfile` | Multi-stage: `base` (Node 26 slim) → `deps` (`npm ci`) → `dev` (hot reload, source mounted) → `build` (`tsc`) → `prod-deps` (`npm ci --omit=dev`) → `prod` (non-root, `dist/` + prod deps, health check, `node dist/server.js`) |
| `backend/.dockerignore` | Excludes `node_modules`, `dist`, `.env*` (except examples), tests output, logs, `.git` |
| `backend/.env.docker.example` | Backend app config for containers (no DB host/port/credentials; those come from compose) |
| `docker-compose.yml` | Shared: `postgres`, `redis`, `migrate`, `backend` definitions, volumes, health checks |
| `docker-compose.dev.yml` | Dev: host ports 5433/6380/5000, backend `dev` target with mounted `src`, init script |
| `docker-compose.prod.yml` | Prod: backend `prod` target, `nginx`, `db-backup`, no DB/Redis ports, restart and logging policies |
| `docker/postgres/init/01-create-test-db.sh` | Creates `POSTGRES_TEST_DB` on first start |
| `docker/nginx/nginx.conf` | Prod reverse proxy: `/api` → backend, HTTP→HTTPS, Cloudflare origin cert, security headers, body limit |
| `docker/backup/backup.sh` | Nightly compressed `pg_dump`, 30-day retention |
| `.env.example` (root) | Compose variables: `POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_DB`, `POSTGRES_TEST_DB` |
| `.gitignore` (root) | `.env`, `docker/nginx/certs/*` (keeps a README) |

### Migrations in production

The production image has no `tsx`; migrations run from compiled JavaScript in `dist/migrations` (`DB_MIGRATION_DIRECTORY=dist/migrations`, `DB_MIGRATION_EXTENSION=js` set by the prod overlay), via the Knex CLI against the compiled `knexConfig`. Verified in the build (AC1/AC7).

### Backend test plan

Manual/automated verification of AC1–AC10 with Docker Desktop: compose up/down, health checks, `npm run test:integration` against the container test DB, image inspection (`docker image inspect`, `docker run --rm … id`, file listing), `docker kill` restart check, backup + restore drill.

### Backend docs to update

`docs-hub/operations/backend-quickstart.md` (Docker workflow), new `docs-hub/operations/deployment-and-environments.md` (prod stack, TLS, backups, restore), `system-design.md` §6 DevOps table, `system-overview.md` deployment section, `nfrs.md` (NFR-REL-01..04 status), `backend/CLAUDE.md` commands.

---

## Frontend part (after backend sign-off)

- `frontend/Dockerfile`: multi-stage (deps → build with `output: "standalone"` → runtime `node server.js`, non-root); `next.config.ts` gains `output: "standalone"` (config change authorized by approving this part).
- `frontend` service in the base compose; dev overlay mounts `src` for `next dev`; prod overlay builds the standalone image.
- nginx: `/` → frontend, `/api` → backend; static assets cached.
- Tests: `npm run build` inside the image; Playwright smoke suite against the containerized frontend (`E2E_USE_START=1` or base URL).
- Docs: `frontend-quickstart.md`, deployment doc.
