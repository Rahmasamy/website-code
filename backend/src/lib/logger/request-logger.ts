import type {NextFunction, Request, Response} from "express";
import {HttpStatus} from "../http/status";
import {logger} from "./logger";

const NS_PER_MS = 1_000_000n;

/** Logs one structured line per completed request: method, path, status and duration. */
export function requestLogger(req: Request, res: Response, next: NextFunction) {
    const startedAt = process.hrtime.bigint();

    res.on("finish", () => {
        const durationMs = Number((process.hrtime.bigint() - startedAt) / NS_PER_MS);
        const metadata = {
            method: req.method,
            path: req.originalUrl.split("?")[0],
            statusCode: res.statusCode,
            durationMs,
        };
        if (res.statusCode >= HttpStatus.INTERNAL_SERVER_ERROR) {
            logger.error("request completed", metadata);
        } else if (res.statusCode >= HttpStatus.BAD_REQUEST) {
            logger.warn("request completed", metadata);
        } else {
            logger.info("request completed", metadata);
        }
    });

    next();
}
