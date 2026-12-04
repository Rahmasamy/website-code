import {HttpStatus} from "../http/status";
import {ErrorCode} from "./error-codes";

/**
 * Base class for expected (operational) errors. Throw a new instance at the failure site so the
 * stack trace points to where the error happened; never share module-level error instances.
 */
export class AppError extends Error {
    readonly statusCode: number;
    readonly code: ErrorCode;
    readonly isOperational: boolean;
    readonly details?: unknown;

    constructor(
        message: string,
        statusCode: number = HttpStatus.INTERNAL_SERVER_ERROR,
        code: ErrorCode = ErrorCode.INTERNAL_ERROR,
        options: {isOperational?: boolean; details?: unknown; cause?: unknown} = {},
    ) {
        super(message, {cause: options.cause});
        this.name = new.target.name;
        this.statusCode = statusCode;
        this.code = code;
        this.isOperational = options.isOperational ?? true;
        this.details = options.details;
        Error.captureStackTrace(this, new.target);
    }
}

export class ValidationError extends AppError {
    constructor(message: string, details?: unknown) {
        super(message, HttpStatus.BAD_REQUEST, ErrorCode.VALIDATION_FAILED, {details});
    }
}

export class NotFoundError extends AppError {
    constructor(message = "Resource not found", code: ErrorCode = ErrorCode.NOT_FOUND) {
        super(message, HttpStatus.NOT_FOUND, code);
    }
}

export class ConflictError extends AppError {
    constructor(message: string, code: ErrorCode = ErrorCode.CONFLICT) {
        super(message, HttpStatus.CONFLICT, code);
    }
}
