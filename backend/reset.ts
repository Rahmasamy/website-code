/**
 * DEVELOPMENT ONLY: drops and recreates the public schema of the database configured in .env.
 * Run with: npm run db:reset   (then npm run migrate:latest)
 */
import knex from 'knex';
import knexConfig from './src/lib/knex/knexConfig';
import {env} from './src/lib/config/env';
import {logger} from './src/lib/logger/logger';

async function run() {
    if (env.isProduction) {
        logger.error("Refusing to reset the database in production");
        process.exit(1);
    }
    const db = knex(knexConfig);
    try {
        await db.raw('DROP SCHEMA public CASCADE');
        await db.raw('CREATE SCHEMA public');
        logger.info("Database schema reset", {database: env.db.name});
    } finally {
        await db.destroy();
    }
}

run().catch((error) => {
    logger.error("Database reset failed", {error});
    process.exit(1);
});
