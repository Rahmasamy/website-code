import {AppError, ConflictError} from "../../lib/error/AppError";
import {ErrorCode} from "../../lib/error/error-codes";
import {HttpStatus} from "../../lib/http/status";

export class UserAlreadyExistsError extends ConflictError {
    constructor() {
        super("A user with the same email or phone already exists", ErrorCode.USER_ALREADY_EXISTS);
    }
}

export class IncorrectCredentialsError extends AppError {
    constructor() {
        super("Incorrect email or password", HttpStatus.UNAUTHORIZED, ErrorCode.INVALID_CREDENTIALS);
    }
}

export class EmailNotVerifiedError extends AppError {
    constructor() {
        super("Please verify your email before signing in", HttpStatus.FORBIDDEN, ErrorCode.EMAIL_NOT_VERIFIED);
    }
}

export class InvalidOTPError extends AppError {
    constructor() {
        super("Invalid or expired code", HttpStatus.UNAUTHORIZED, ErrorCode.INVALID_OTP);
    }
}

export class OtpLockedError extends AppError {
    constructor() {
        super("Too many wrong attempts. Please request a new code", HttpStatus.FORBIDDEN, ErrorCode.OTP_LOCKED);
    }
}
