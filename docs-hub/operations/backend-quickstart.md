---
title: Backend quickstart
owner: DAFA Engineering
status: draft
last_verified: 2026-12-03
tags: [operations, how-to]
related: [../quality/backend-testing-strategy.md, ../architecture/system-overview.md]
---

# Backend quickstart (local development)

## Prerequisites

- Node.js (the project currently runs on Node 26) and npm.
- PostgreSQL with two databases: one for development, one for tests.
- Redis (local, password optional).
- A Mailjet account with a verified sender address (for password-reset emails).

## Backend

```bash
cd backend
npm install
cp .env.example .env         # fill in every value, see the comments in the file
cp .env.example .env.test    # point DB_NAME at the TEST database; NODE_ENV=test; BCRYPT_SALT_ROUNDS=4; LOG_LEVEL=error
npm run migrate:latest
npm run dev                  # http://localhost:5000/api/health
```

Every variable in `.env.example` is required. If one is missing or invalid the server prints the list and exits.

### One-time reset after the December 2026 cleanup

The migrations inherited from the earlier ordering-app project were removed and rewritten. Databases created before that point still record the old migrations, so Knex will refuse to migrate. Reset each one once (this **deletes all data** in that database):

```bash
npm run db:reset && npm run migrate:latest                      # development DB (.env)
npx tsx --env-file=.env.test reset.ts                           # test DB (.env.test)
```

### Create the first admin

Public registration only creates customers. Seed an admin with credentials supplied for this run only:

```bash
SEED_ADMIN_EMAIL=admin@your-domain SEED_ADMIN_PHONE=01000000000 \
SEED_ADMIN_NAME="DAFA Admin" SEED_ADMIN_PASSWORD='a-long-unique-password' \
npm run seed:run
```

### Docker (alternative to local Postgres/Redis)

The repository root has a Compose stack (Postgres 17, Redis 7, migrations, backend). See [deployment-and-environments.md](deployment-and-environments.md) for setup; in short: copy `.env.example` → `.env` and `backend/.env.docker.example` → `backend/.env.docker`, then `docker compose -f docker-compose.yml -f docker-compose.dev.yml up --watch`. Postgres is on host port 5433 and Redis on 6380 by default.

## Checks

```bash
npm run typecheck
npm test                    # unit
npm run test:integration    # needs the test DB and Redis
npm run build
```


## Troubleshooting

| Symptom | Cause |
|---|---|
| `Invalid environment configuration. Refusing to start.` | A variable in `.env` is missing/invalid; the message lists which |
| `/api/health` returns 503 with `database: down` | Wrong DB credentials or Postgres not running (check server logs for the error) |
| Knex "migration directory is corrupt" | Old migrations recorded in the DB; do the one-time reset above |
| 429 on login during testing | Login rate limit; wait for `Retry-After` seconds or lower attempts in `.env.test` |
