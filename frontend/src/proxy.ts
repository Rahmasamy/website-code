import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/** httpOnly hint cookie set by the backend while a session exists (ADR-0013). Carries no authority. */
const SESSION_HINT_COOKIE = "session";
const LOGIN_PATH = "/login";
const NEXT_PARAM = "next";

/**
 * UX-only redirect: signed-out visitors to account pages go to the login page and come back afterwards.
 * The backend still authorizes every API request; this never grants access by itself.
 */
export function proxy(request: NextRequest) {
  if (request.cookies.get(SESSION_HINT_COOKIE)) {
    return NextResponse.next();
  }
  const loginUrl = new URL(LOGIN_PATH, request.url);
  loginUrl.searchParams.set(NEXT_PARAM, `${request.nextUrl.pathname}${request.nextUrl.search}`);
  return NextResponse.redirect(loginUrl);
}

export const config = {
  matcher: ["/profile/:path*", "/favorites/:path*", "/checkout/:path*", "/dashboard/:path*"],
};
