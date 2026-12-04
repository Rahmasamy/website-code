import {Response} from "express";
import {PaginationMeta} from "./pagination/cursor-pagination";
import {HttpStatus} from "./status";
import {ErrorCode} from "../error/error-codes";

export interface ApiSuccess<T = unknown> {
    success: true;
    data: T;
    meta?: Record<string, unknown>;
}

export interface ApiFailure {
    success: false;
    error: {
        code: ErrorCode;
        message: string;
        details?: unknown;
        correlationId?: string;
    };
}

export function sendSuccess<T>(res: Response, data: T, statusCode: number = HttpStatus.OK, meta?: Record<string, unknown>) {
    const body: ApiSuccess<T> = {success: true, data};
    if (meta) body.meta = meta;
    res.status(statusCode).json(body);
}

export function sendPaginated<T>(res: Response, data: T[], meta: PaginationMeta) {
    sendSuccess(res, data, HttpStatus.OK, {...meta});
}

export function sendError(
    res: Response,
    statusCode: number,
    code: ErrorCode,
    message: string,
    correlationId?: string,
    details?: unknown,
) {
    const body: ApiFailure = {success: false, error: {code, message, correlationId}};
    if (details !== undefined) body.error.details = details;
    res.status(statusCode).json(body);
}
