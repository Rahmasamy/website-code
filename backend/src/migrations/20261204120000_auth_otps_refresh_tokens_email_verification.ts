import type { Knex } from "knex";

/**
 * Authentication rework (spec docs-hub/specs/authentication.md, ADR-0013).
 * Owners: users.email_verified_at -> Customer Profiles; auth_otps, refresh_tokens -> Identity & Access.
 * Replaces password_resets with the general auth_otps table (only dev/test data existed).
 */
export async function up(knex: Knex): Promise<void> {
    await knex.raw(`
        ALTER TABLE users ADD COLUMN email_verified_at TIMESTAMPTZ;
        -- Accounts created before verification existed are treated as verified.
        UPDATE users SET email_verified_at = created_at WHERE email_verified_at IS NULL;

        CREATE TABLE auth_otps (
            id BIGSERIAL PRIMARY KEY,
            user_id BIGINT NOT NULL,
            purpose VARCHAR(30) NOT NULL,
            otp_hash CHAR(64) NOT NULL,
            failed_attempts SMALLINT NOT NULL,
            expires_at TIMESTAMPTZ NOT NULL,
            consumed_at TIMESTAMPTZ,
            invalidated_at TIMESTAMPTZ,
            created_at TIMESTAMPTZ NOT NULL,

            CONSTRAINT fk_auth_otps_user_id FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
            CONSTRAINT chk_auth_otps_purpose CHECK (purpose IN ('email_verification', 'password_reset')),
            CONSTRAINT chk_auth_otps_failed_attempts CHECK (failed_attempts >= 0)
        );
        CREATE INDEX idx_auth_otps_user_id_purpose ON auth_otps (user_id, purpose);

        DROP TABLE password_resets;

        CREATE TABLE refresh_tokens (
            id BIGSERIAL PRIMARY KEY,
            user_id BIGINT NOT NULL,
            family_id UUID NOT NULL,
            token_hash CHAR(64) NOT NULL,
            expires_at TIMESTAMPTZ NOT NULL,
            family_expires_at TIMESTAMPTZ NOT NULL,
            used_at TIMESTAMPTZ,
            revoked_at TIMESTAMPTZ,
            revoked_reason VARCHAR(20),
            created_at TIMESTAMPTZ NOT NULL,

            CONSTRAINT fk_refresh_tokens_user_id FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
            CONSTRAINT uq_refresh_tokens_token_hash UNIQUE (token_hash),
            CONSTRAINT chk_refresh_tokens_revoked_reason
                CHECK (revoked_reason IS NULL OR revoked_reason IN ('logout', 'logout_all', 'password_reset', 'reuse_detected'))
        );
        CREATE INDEX idx_refresh_tokens_user_id ON refresh_tokens (user_id);
        CREATE INDEX idx_refresh_tokens_family_id ON refresh_tokens (family_id);
    `);
}

export async function down(knex: Knex): Promise<void> {
    await knex.raw(`
        DROP TABLE refresh_tokens;

        CREATE TABLE password_resets (
            id BIGSERIAL PRIMARY KEY,
            user_id BIGINT NOT NULL,
            otp_hash CHAR(64) NOT NULL,
            expires_at TIMESTAMPTZ NOT NULL,
            consumed_at TIMESTAMPTZ,
            created_at TIMESTAMPTZ NOT NULL,
            CONSTRAINT fk_password_resets_user_id FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
        );
        CREATE INDEX idx_password_resets_user_id ON password_resets (user_id);

        DROP TABLE auth_otps;
        ALTER TABLE users DROP COLUMN email_verified_at;
    `);
}
