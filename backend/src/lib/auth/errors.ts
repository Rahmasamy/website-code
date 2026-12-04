import {AppError} from "../error/AppError";
import {ErrorCode} from "../error/error-codes";
import {HttpStatus} from "../http/status";

export class NotAuthenticatedError extends AppError {
    constructor() {
        super("Not authenticated", HttpStatus.UNAUTHORIZED, ErrorCode.NOT_AUTHENTICATED);
    }
}

export class ForbiddenError extends AppError {
    constructor() {
        super("You do not have permission to perform this action", HttpStatus.FORBIDDEN, ErrorCode.FORBIDDEN);
    }
}
