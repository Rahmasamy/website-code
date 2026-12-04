---
name: write-migration
description: How to write a DAFA database migration - raw SQL in Knex migration files, naming conventions, no defaults, realistic lengths, indexes and safe rollout. Use whenever a table, column, constraint or index is added or changed in backend/src/migrations.
---

# Write a migration (DAFA, Knex + PostgreSQL)

## Create

```bash
cd backend
npm run migrate:make -- create_<table>_table      # or add_<column>_to_<table>
```

The file lands in `src/migrations/` (TypeScript). Write SQL with `knex.raw`, never the schema builder:

```ts
import type {Knex} from "knex";

export async function up(knex: Knex): Promise<void> {
    await knex.raw(`
        CREATE TABLE collections (
            id BIGSERIAL PRIMARY KEY,
            slug VARCHAR(120) NOT NULL,
            name_ar VARCHAR(120) NOT NULL,
            name_en VARCHAR(120),
            status VARCHAR(20) NOT NULL,
            created_at TIMESTAMPTZ NOT NULL,
            updated_at TIMESTAMPTZ NOT NULL,
            CONSTRAINT uq_collections_slug UNIQUE (slug),
            CONSTRAINT chk_collections_status CHECK (status IN ('draft', 'published', 'archived'))
        );
        CREATE INDEX idx_collections_status ON collections (status);
    `);
}

export async function down(knex: Knex): Promise<void> {
    await knex.raw(`DROP TABLE collections;`);
}
```

## Rules

- **No `DEFAULT`** on any column (incidents: forgotten stock/price silently defaulted). The application sets every value.
- Names: `idx_<table>_<column>`, `fk_<table>_<column>`, `uq_<table>_<column>`, `chk_<table>_<column>`; tables plural snake_case.
- Types: `BIGSERIAL`/`BIGINT` ids and FKs; `VARCHAR(n)` with realistic limits (mirror in module `constants.ts` + DTO `@MaxLength`); `TIMESTAMPTZ`; money `BIGINT` `_minor` + `currency CHAR(3)`; enums as `VARCHAR` + `CHECK`.
- Index every FK and every column used to filter, sort or search.
- `ON DELETE` behavior chosen deliberately (CASCADE only for owned child rows; RESTRICT for references like order → product).
- Only create tables owned by one module; note the owner in a comment at the top.
- Always write a working `down`.

## Rollout

- Never edit a migration that has run in a shared environment; add a new one. (Local-only migrations may be edited before anyone else runs them.)
- Adding a NOT NULL column to a populated table: add nullable → backfill → `SET NOT NULL` in separate steps.
- Run `npm run migrate:latest` locally and `npm run test:integration` (global setup migrates the test DB). Update `docs-hub/architecture/data-model.md`.
