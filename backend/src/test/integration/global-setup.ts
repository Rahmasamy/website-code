import path from "node:path";
import {config} from "dotenv";

/** Runs once before the integration suite: brings the test database schema up to date. */
export default async function globalSetup() {
    config({path: path.resolve(__dirname, "../../../.env.test"), quiet: true});
    // Loaded after .env.test so configuration validation sees the test values. A plain require is used
    // because Jest's globalSetup does not apply moduleNameMapper to dynamic import() specifiers.
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const {db} = require("../../lib/knex/knex") as typeof import("../../lib/knex/knex");
    try {
        await db.migrate.latest();
    } finally {
        await db.destroy();
    }
}
