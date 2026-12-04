import "reflect-metadata";
import http from "http";
import {createApp} from './app';
import {env} from './lib/config/env';
import {db} from './lib/knex/knex';
import {cacheProvider} from "./lib/cache/init";
import {logger} from "./lib/logger/logger";
import {toMs} from "./pkg/utils/time";

const SHUTDOWN_TIMEOUT_MS = toMs(10, 's');
const EXIT_OK = 0;
const EXIT_FAILURE = 1;

const app = createApp();
const server = http.createServer(app);

server.listen(env.port, () => {
    logger.info("Server listening", {port: env.port, nodeEnv: env.nodeEnv});
});

let shuttingDown = false;

async function shutdown(signal: string) {
    if (shuttingDown) return;
    shuttingDown = true;
    logger.info("Shutdown started", {signal});

    const forceExit = setTimeout(() => {
        logger.error("Shutdown timed out, forcing exit", {timeoutMs: SHUTDOWN_TIMEOUT_MS});
        process.exit(EXIT_FAILURE);
    }, SHUTDOWN_TIMEOUT_MS);
    forceExit.unref();

    server.close(async (closeError) => {
        try {
            await Promise.allSettled([db.destroy(), cacheProvider.close()]);
            logger.info("Shutdown complete");
            process.exit(closeError ? EXIT_FAILURE : EXIT_OK);
        } catch (error) {
            logger.error("Shutdown failed", {error});
            process.exit(EXIT_FAILURE);
        }
    });
}

process.on("SIGINT", () => void shutdown("SIGINT"));
process.on("SIGTERM", () => void shutdown("SIGTERM"));
process.on("unhandledRejection", (reason) => {
    logger.error("Unhandled promise rejection", {error: reason});
});
process.on("uncaughtException", (error) => {
    logger.error("Uncaught exception", {error});
    void shutdown("uncaughtException");
});
