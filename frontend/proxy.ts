import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Next 16 "proxy" convention (formerly middleware). Currently a no-op: the empty matcher means it runs on no
// routes. Protected-route redirects are UX only; the backend remains authoritative for authorization.
export function proxy(_request: NextRequest) {
  return NextResponse.next();
}

export const config = {
  matcher: [],
};
