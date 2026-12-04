import type { Knex } from "knex";

export async function up(knex: Knex): Promise<void> {
    await knex.raw(`
        CREATE TABLE customer_addresses (
            id BIGSERIAL PRIMARY KEY,
            user_id BIGINT NOT NULL,
            label VARCHAR(50) NOT NULL,
            country VARCHAR(60) NOT NULL,
            city VARCHAR(60) NOT NULL,
            street VARCHAR(150) NOT NULL,
            building VARCHAR(50),
            apartment_number VARCHAR(20),
            type VARCHAR(20) NOT NULL,
            lat DECIMAL(10, 7) NOT NULL,
            lng DECIMAL(10, 7) NOT NULL,
            is_default BOOLEAN NOT NULL,
            created_at TIMESTAMPTZ NOT NULL,
            updated_at TIMESTAMPTZ NOT NULL,

            CONSTRAINT fk_customer_addresses_user_id FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
            CONSTRAINT chk_customer_addresses_type CHECK (type IN ('office', 'home', 'public_place'))
        );

        CREATE INDEX idx_customer_addresses_user_id ON customer_addresses (user_id);
        -- At most one default address per customer.
        CREATE UNIQUE INDEX uq_customer_addresses_user_id_default ON customer_addresses (user_id) WHERE is_default;
    `);
}

export async function down(knex: Knex): Promise<void> {
    await knex.raw(`DROP TABLE customer_addresses;`);
}
