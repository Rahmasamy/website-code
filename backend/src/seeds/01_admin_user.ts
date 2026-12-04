import type {Knex} from "knex";
import {z} from "zod";
import {hashPassword} from "../app/auth/utils";
import {SystemRole} from "../app/user/enums";
import {USER_LIMITS, USERS_TABLE} from "../app/user/constants";
import {logger} from "../lib/logger/logger";

/**
 * Creates the first administrator. Public registration only creates customers, so this is the
 * supported way to bootstrap an admin. Credentials come from the environment of the seed run only
 * (never commit them):  SEED_ADMIN_EMAIL, SEED_ADMIN_PHONE, SEED_ADMIN_NAME, SEED_ADMIN_PASSWORD
 */
const schema = z.object({
    SEED_ADMIN_EMAIL: z.email().max(USER_LIMITS.EMAIL_MAX),
    SEED_ADMIN_PHONE: z.string().regex(/^\d+$/).min(USER_LIMITS.PHONE_MIN).max(USER_LIMITS.PHONE_MAX),
    SEED_ADMIN_NAME: z.string().trim().min(1).max(USER_LIMITS.NAME_MAX),
    SEED_ADMIN_PASSWORD: z.string().min(12),
});

export async function seed(knex: Knex): Promise<void> {
    const parsed = schema.safeParse(process.env);
    if (!parsed.success) {
        throw new Error(`Admin seed requires: ${parsed.error.issues.map((issue) => issue.path.join('.')).join(', ')}`);
    }
    const admin = parsed.data;

    const existing = await knex.raw<{rows: {exists: boolean}[]}>(
        `SELECT EXISTS (SELECT 1 FROM ${USERS_TABLE} WHERE email = ?) AS "exists"`,
        [admin.SEED_ADMIN_EMAIL],
    );
    if (existing.rows[0].exists) {
        logger.info("Admin seed skipped: user already exists");
        return;
    }

    const now = new Date();
    await knex(USERS_TABLE).insert({
        email: admin.SEED_ADMIN_EMAIL,
        phone: admin.SEED_ADMIN_PHONE,
        name: admin.SEED_ADMIN_NAME,
        password_hash: await hashPassword(admin.SEED_ADMIN_PASSWORD),
        system_role: SystemRole.ADMIN,
        created_at: now,
        updated_at: now,
        deleted_at: null,
    });
    logger.info("Admin user seeded");
}
