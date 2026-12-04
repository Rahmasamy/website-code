import {NextFunction, Request, Response} from "express";
import {verifyAccessToken} from "../../app/auth/utils";
import {SystemRole} from "../../app/user/enums";
import {setContextUserId} from "../correlation/request-context";
import {AUTH_COOKIES} from "../utils/cookie";
import {ForbiddenError, NotAuthenticatedError} from "./errors";

/** Requires a valid access-token cookie and attaches the caller to `req.user`. */
export function authenticate(req: Request, _res: Response, next: NextFunction) {
    const token: unknown = req.cookies?.[AUTH_COOKIES.ACCESS_TOKEN];
    if (typeof token !== "string" || token.length === 0) {
        return next(new NotAuthenticatedError());
    }
    try {
        const payload = verifyAccessToken(token);
        req.user = {userId: payload.userId, role: payload.role, email: payload.email};
        setContextUserId(payload.userId);
        next();
    } catch {
        next(new NotAuthenticatedError());
    }
}

/** Returns the authenticated caller's id inside a handler protected by `authenticate`. */
export function requireUserId(req: Request): number {
    if (!req.user) throw new NotAuthenticatedError();
    return req.user.userId;
}

/** Requires the authenticated caller to have one of the given roles. Use after `authenticate`. */
export function authorize(...roles: SystemRole[]) {
    return (req: Request, _res: Response, next: NextFunction) => {
        if (!req.user) {
            return next(new NotAuthenticatedError());
        }
        if (!roles.includes(req.user.role)) {
            return next(new ForbiddenError());
        }
        next();
    };
}
