import {CookieOptions, Response} from "express";
import {env} from "../config/env";

export const AUTH_COOKIES = {
    ACCESS_TOKEN: "access_token",
    REFRESH_TOKEN: "refresh_token",
    /** UX hint for the frontend proxy (value "1"); carries no authority. */
    SESSION_HINT: "session",
} as const;

/** The refresh cookie is sent only to auth endpoints (refresh, logout). */
export const REFRESH_TOKEN_COOKIE_PATH = "/api/auth";
const ROOT_COOKIE_PATH = "/";
const SESSION_HINT_VALUE = "1";

function baseCookieOptions(): CookieOptions {
    return {
        httpOnly: true,
        secure: env.isProduction,
        sameSite: "lax",
    };
}

/** Sets the access, refresh and session-hint cookies for a session. */
export function setSessionCookies(res: Response, accessToken: string, refreshToken: string, refreshExpiresAt: Date) {
    const refreshMaxAge = Math.max(refreshExpiresAt.getTime() - Date.now(), 0);
    res.cookie(AUTH_COOKIES.ACCESS_TOKEN, accessToken, {
        ...baseCookieOptions(),
        path: ROOT_COOKIE_PATH,
        maxAge: env.auth.accessTtlMs,
    });
    res.cookie(AUTH_COOKIES.REFRESH_TOKEN, refreshToken, {
        ...baseCookieOptions(),
        path: REFRESH_TOKEN_COOKIE_PATH,
        maxAge: refreshMaxAge,
    });
    res.cookie(AUTH_COOKIES.SESSION_HINT, SESSION_HINT_VALUE, {
        ...baseCookieOptions(),
        path: ROOT_COOKIE_PATH,
        maxAge: refreshMaxAge,
    });
}

/** Clears every auth cookie (paths must match the ones used when setting them). */
export function clearSessionCookies(res: Response) {
    res.clearCookie(AUTH_COOKIES.ACCESS_TOKEN, {...baseCookieOptions(), path: ROOT_COOKIE_PATH});
    res.clearCookie(AUTH_COOKIES.REFRESH_TOKEN, {...baseCookieOptions(), path: REFRESH_TOKEN_COOKIE_PATH});
    res.clearCookie(AUTH_COOKIES.SESSION_HINT, {...baseCookieOptions(), path: ROOT_COOKIE_PATH});
}
