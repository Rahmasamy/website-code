/**
 * The browser always calls the API on the same origin under this prefix.
 * Development: next.config.ts rewrites /api/* to BACKEND_URL. Production: nginx routes /api to the backend.
 * No backend URL or secret is ever shipped to the browser (ADR-0015).
 */
export const API_PREFIX = "/api";
