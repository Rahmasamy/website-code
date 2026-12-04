import type { Knex } from "knex";

export async function up(knex: Knex): Promise<void> {
    await knex.raw(`
        CREATE TABLE users (
            id BIGSERIAL PRIMARY KEY,
            email VARCHAR(254) NOT NULL,
            phone VARCHAR(15) NOT NULL,
            name VARCHAR(100) NOT NULL,
            password_hash VARCHAR(255) NOT NULL,
            system_role VARCHAR(20) NOT NULL,
            created_at TIMESTAMPTZ NOT NULL,
            updated_at TIMESTAMPTZ NOT NULL,
            deleted_at TIMESTAMPTZ,

            CONSTRAINT uq_users_email UNIQUE (email),
            CONSTRAINT uq_users_phone UNIQUE (phone),
            CONSTRAINT chk_users_system_role CHECK (system_role IN ('customer', 'admin'))
        );

        CREATE INDEX idx_users_system_role ON users (system_role);
    `);
}

export async function down(knex: Knex): Promise<void> {
    await knex.raw(`DROP TABLE users;`);
}
