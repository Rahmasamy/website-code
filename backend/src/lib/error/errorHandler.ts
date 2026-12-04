import type {Request, Response, NextFunction} from "express";
import jwt from "jsonwebtoken";
import {logger} from "../logger/logger";
import {HttpStatus} from "../http/status";
import {sendError} from "../http/response";
import {AppError} from "./AppError";
import {ErrorCode} from "./error-codes";

const GENERIC_ERROR_MESSAGE = "Something went wrong";
const BODY_PARSER_TOO_LARGE = "entity.too.large";
const BODY_PARSER_PARSE_FAILED = "entity.parse.failed";

function toAppError(err: unknown): AppError {
    if (err instanceof AppError) return err;

    if (err instanceof jwt.TokenExpiredError || err instanceof jwt.JsonWebTokenError) {
        return new AppError("Not authenticated", HttpStatus.UNAUTHORIZED, ErrorCode.NOT_AUTHENTICATED, {cause: err});
    }

    const type = (err as {type?: string} | null)?.type;
    if (type === BODY_PARSER_PARSE_FAILED) {
        return new AppError("Malformed JSON body", HttpStatus.BAD_REQUEST, ErrorCode.MALFORMED_REQUEST, {cause: err});
    }
    if (type === BODY_PARSER_TOO_LARGE) {
        return new AppError("Request body too large", HttpStatus.PAYLOAD_TOO_LARGE, ErrorCode.PAYLOAD_TOO_LARGE, {cause: err});
    }

    return new AppError(
        err instanceof Error ? err.message : GENERIC_ERROR_MESSAGE,
        HttpStatus.INTERNAL_SERVER_ERROR,
        ErrorCode.INTERNAL_ERROR,
        {isOperational: false, cause: err},
    );
}

/**
 * Central error handler. Logs with full context (stack, route, correlation ID via the logger) but
 * never the request body, and never leaks internal details to the client.
 */
export function errorHandler(err: unknown, req: Request, res: Response, _next: NextFunction) {
    const appError = toAppError(err);
    const original = err instanceof Error ? err : appError;

    const metadata = {
        statusCode: appError.statusCode,
        code: appError.code,
        operational: appError.isOperational,
        method: req.method,
        path: req.originalUrl.split("?")[0],
        error: original,
    };

    if (appError.isOperational && appError.statusCode < HttpStatus.INTERNAL_SERVER_ERROR) {
        logger.warn(appError.message, metadata);
        return sendError(res, appError.statusCode, appError.code, appError.message, req.correlationId, appError.details);
    }

    logger.error(appError.message, metadata);
    const message = appError.isOperational ? appError.message : GENERIC_ERROR_MESSAGE;
    return sendError(res, appError.statusCode, appError.code, message, req.correlationId);
}

export function notFoundHandler(req: Request, _res: Response, next: NextFunction) {
    next(new AppError(`Route ${req.method} ${req.path} not found`, HttpStatus.NOT_FOUND, ErrorCode.ROUTE_NOT_FOUND));
}
