import path from "node:path";
import {config} from "dotenv";

/** Runs once before the integration suite: brings the test database schema up to date. */
export default async function globalSetup() {
    config({path: path.resolve(__dirname, "../../../.env.test"), quiet: true});
    const {db} = await import("../../lib/knex/knex.js");
    try {
        await db.migrate.latest();
    } finally {
        await db.destroy();
    }
}
