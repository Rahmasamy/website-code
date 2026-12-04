import "reflect-metadata";
import express from "express";
import cookieParser from 'cookie-parser';
import cors from "cors";
import helmet from "helmet";
import {env} from "./lib/config/env";
import {routes} from "./routes";
import {correlationId} from "./lib/correlation/correlationId";
import {requestLogger} from "./lib/logger/request-logger";
import {errorHandler, notFoundHandler} from "./lib/error/errorHandler";

const API_PREFIX = '/api';

export function createApp() {
    const app = express();
    app.disable('x-powered-by');
    // Behind nginx (and Cloudflare) the client IP comes from X-Forwarded-For; trust only the configured hops.
    app.set('trust proxy', env.http.trustProxyHops);
    // Needed for the bracket filter syntax on list endpoints, e.g. ?price[lte]=20
    app.set('query parser', 'extended');

    app.use(correlationId);
    app.use(requestLogger);
    app.use(helmet());
    app.use(cors({origin: env.http.corsOrigins, credentials: true}));
    app.use(express.json({limit: env.http.jsonBodyLimit}));
    app.use(cookieParser());

    app.use(API_PREFIX, routes);

    app.use(notFoundHandler);
    app.use(errorHandler);
    return app;
}
