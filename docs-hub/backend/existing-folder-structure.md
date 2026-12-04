---
title: Backend folder structure
owner: DAFA Engineering
status: draft
last_verified: 2026-12-04
tags: [backend, structure]
related: [backend-overview.md, ../architecture/module-boundaries.md, ../frontend/existing-folder-structure.md]
---

# Backend folder structure

Mirror of [frontend existing-folder-structure.md](../frontend/existing-folder-structure.md). Preserve this layout; new modules follow the same shape.

```
backend/
  src/
    server.ts            # HTTP server, graceful shutdown, process error handlers
    app.ts               # middleware order, /api mount, not-found and error handlers
    routes.ts            # mounts module routers
    app/<module>/        # auth, user, customer-address, health
      routes.ts          # router; resolves controller from the DI container
      controller/        # HTTP only: validate, call service, respond
      service/           # business rules, transactions, public module API
      repository/        # Knex queries with explicit columns (only layer touching the DB)
      dto/               # class-validator request DTOs
      entity/            # domain entities
      templates/         # e.g. email templates (auth)
      errors.ts  enums.ts  constants.ts
    lib/                 # app infrastructure
      auth/ (guard, errors)  cache/ (init, withCache)  config/ (env)  correlation/
      di/ (container, tokens)  error/ (AppError, error codes, handler)  http/ (status, headers, response, pagination)
      idempotency/  knex/  logger/  rate-limit/  types/  utils/ (cookie)  validation/
    pkg/                 # provider adapters behind interfaces: cache (Redis), email (Mailjet), utils (time)
    migrations/          # raw-SQL Knex migrations
    seeds/               # 01_admin_user.ts
    test/
      unit/              # Jest unit tests
      integration/       # Supertest + real DB/Redis (global-setup migrates the test DB)
      helpers/           # truncateAll
  .env.example  jest.config.js  jest-integration.config.js  knexfile.ts  reset.ts  tsconfig*.json
```

Rules: singular folder names (`controller`, `service`, `repository`); never re-create removed duplicates (`common/`, `repo/`, `controllers/`, `services/`); a module only uses another module's service.
