/** Query parameter used to return to the page that required sign-in. */
export const NEXT_PARAM = "next";

/**
 * Returns `next` only if it is a same-site relative path ("/checkout"), otherwise the fallback.
 * Prevents open redirects such as "//evil.example" or "https://evil.example".
 */
export function getSafeRedirect(next: string | null | undefined, fallback: string): string {
  if (!next || !next.startsWith("/") || next.startsWith("//") || next.startsWith("/\\")) return fallback;
  return next;
}
