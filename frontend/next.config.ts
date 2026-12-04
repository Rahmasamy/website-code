import type { NextConfig } from "next";

/**
 * Backend origin for the /api rewrite (server-side only, never exposed to the browser).
 * Development: http://localhost:5000 (see frontend/.env.example). Production: nginx serves /api on the
 * same domain, so the rewrite is only a fallback there (ADR-0015).
 */
function backendUrl(): string {
  const value = process.env.BACKEND_URL;
  if (!value) {
    throw new Error("BACKEND_URL is not set. Copy frontend/.env.example to frontend/.env.local and set it.");
  }
  return value.replace(/\/+$/, "");
}

const nextConfig: NextConfig = {
  // Same-origin API: the browser calls /api/*, forwarded to the backend.
  async rewrites() {
    return [{ source: "/api/:path*", destination: `${backendUrl()}/api/:path*` }];
  },
  // Legacy URLs consolidated on 2026-12-04: one canonical box URL (/shop/[id]) and one set of auth pages
  // (the standalone (auth) route group). Permanent redirects keep old links and bookmarks working.
  async redirects() {
    return [
      { source: "/boxes/:id", destination: "/shop/:id", permanent: true },
      { source: "/auth/login", destination: "/login", permanent: true },
      { source: "/auth/signup", destination: "/register", permanent: true },
      { source: "/auth/forget-pass", destination: "/forgot-password", permanent: true },
      { source: "/auth/otp-verify", destination: "/verify-otp", permanent: true },
      { source: "/auth/new-pass", destination: "/reset-password", permanent: true },
      { source: "/auth/success-pass", destination: "/login", permanent: true },
    ];
  },
};

export default nextConfig;
