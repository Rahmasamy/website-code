import {Router} from 'express';
import {pingDB} from "../../lib/knex/knex";
import {container} from "../../lib/di/container";
import {TOKENS} from "../../lib/di/tokens";
import {HttpStatus} from "../../lib/http/status";
import {logger} from "../../lib/logger/logger";
import {ICacheProvider} from "../../pkg/cache/cache.interface";

export const healthRouter = Router();

const DEPENDENCY_UP = "up";
const DEPENDENCY_DOWN = "down";
const STATUS_OK = "ok";
const STATUS_DEGRADED = "degraded";

type DependencyStatus = typeof DEPENDENCY_UP | typeof DEPENDENCY_DOWN;

async function check(name: string, probe: () => Promise<void>): Promise<DependencyStatus> {
    try {
        await probe();
        return DEPENDENCY_UP;
    } catch (error) {
        logger.error("Health check dependency failed", {dependency: name, error});
        return DEPENDENCY_DOWN;
    }
}

/** Liveness + readiness: reports each dependency and returns 503 if any is down. */
healthRouter.get('/', async (_req, res) => {
    const cacheProvider = container.resolve<ICacheProvider>(TOKENS.CacheProvider);
    const [database, cache] = await Promise.all([
        check("database", pingDB),
        check("redis", () => cacheProvider.ping()),
    ]);
    const healthy = database === DEPENDENCY_UP && cache === DEPENDENCY_UP;

    res.status(healthy ? HttpStatus.OK : HttpStatus.SERVICE_UNAVAILABLE).json({
        status: healthy ? STATUS_OK : STATUS_DEGRADED,
        dependencies: {database, redis: cache},
        timestamp: new Date().toISOString(),
    });
});
