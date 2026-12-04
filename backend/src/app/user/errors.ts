import {NotFoundError} from "../../lib/error/AppError";
import {ErrorCode} from "../../lib/error/error-codes";

export class UserNotFoundError extends NotFoundError {
    constructor() {
        super("User not found", ErrorCode.USER_NOT_FOUND);
    }
}
