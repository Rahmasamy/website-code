import type {Request, Response, NextFunction} from "express";
import {randomUUID} from 'node:crypto';
import {HTTP_HEADERS} from "../http/headers";
import {runWithRequestContext} from "./request-context";

const MAX_INCOMING_ID_LENGTH = 128;
const SAFE_ID_PATTERN = /^[A-Za-z0-9._-]+$/;

function isAcceptableIncomingId(value: unknown): value is string {
    return typeof value === "string"
        && value.length > 0
        && value.length <= MAX_INCOMING_ID_LENGTH
        && SAFE_ID_PATTERN.test(value);
}

/**
 * Reuses a well-formed incoming correlation ID (so traces can span the frontend and backend),
 * otherwise generates one. The ID is returned in the response header and attached to every log line
 * written while handling the request.
 */
export function correlationId(req: Request, res: Response, next: NextFunction) {
    const incoming = req.get(HTTP_HEADERS.CORRELATION_ID);
    const id = isAcceptableIncomingId(incoming) ? incoming : randomUUID();

    req.correlationId = id;
    res.setHeader(HTTP_HEADERS.CORRELATION_ID, id);
    runWithRequestContext({correlationId: id}, next);
}
