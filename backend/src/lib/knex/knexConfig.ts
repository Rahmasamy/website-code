import path from "path";
import type {Knex} from "knex";
import {env} from '../config/env';

const knexConfig: Knex.Config = {
    client: "pg",
    connection: {
        host: env.db.host,
        port: env.db.port,
        user: env.db.username,
        password: env.db.password,
        database: env.db.name,
    },
    pool: {
        max: env.db.poolMax,
    },
    migrations: {
        directory: env.db.migrationDirectory,
        extension: env.db.migrationExtension,
    },
    seeds: {
        directory: path.resolve(__dirname, "../../seeds"),
        extension: env.db.migrationExtension,
    },
};

export default knexConfig;
export {knexConfig};
