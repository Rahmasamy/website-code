import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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
