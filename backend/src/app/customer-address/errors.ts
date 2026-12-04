import {NotFoundError} from "../../lib/error/AppError";
import {ErrorCode} from "../../lib/error/error-codes";

export class AddressNotFoundError extends NotFoundError {
    constructor() {
        super("Address not found", ErrorCode.ADDRESS_NOT_FOUND);
    }
}
