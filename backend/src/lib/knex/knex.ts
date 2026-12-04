import knex from "knex";
import {types} from "pg";
import config from "./knexConfig";

// Postgres returns BIGINT (int8) as a string by default. Our ids stay far below Number.MAX_SAFE_INTEGER,
// so parse them as numbers to keep entity ids consistent. Money must never rely on this (use integer minor units).
const PG_INT8_TYPE_ID = 20;
types.setTypeParser(PG_INT8_TYPE_ID, (value: string) => Number.parseInt(value, 10));

export const db = knex(config);

/** Verifies the database connection; used by the health check. */
export async function pingDB(): Promise<void> {
    await db.raw("SELECT 1");
}
