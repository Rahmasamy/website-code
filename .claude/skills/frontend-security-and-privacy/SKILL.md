---
name: frontend-security-and-privacy
description: DAFA frontend security and privacy rules - cookie-based auth with backend-enforced authorization, protected routes as UX only, XSS-safe rendering, external links, uploads, NEXT_PUBLIC env exposure, browser storage, logs/analytics and gift-message privacy. Use for auth, forms, user content, env variables or data storage in frontend/.
---

# Frontend security and privacy

Reference: `docs-hub/frontend/frontend-security.md`.

1. **Auth**: the backend sets httpOnly `access_token`/`refresh_token` cookies. The frontend never reads, stores or logs tokens; it calls the API with `credentials: "include"`. No tokens in `localStorage`/`sessionStorage`.
2. **Protected routes are UX only**: redirecting signed-out users from `/profile` or `/checkout` (via the proxy/middleware or a server check) improves UX, but the backend decides access. Never rely on hidden buttons for authorization (e.g. admin links).
3. **XSS**: render user content (names, gift messages, addresses) as text; no `dangerouslySetInnerHTML` with user or API content. If rich content from a CMS is ever approved, sanitize on the server.
4. **External links**: `target="_blank"` always with `rel="noopener noreferrer"` (e.g. Instagram section).
5. **Env variables**: anything prefixed `NEXT_PUBLIC_` is public. Only non-secret values (API base URL). `.env*` files are git-ignored and must not be read by agents.
6. **Storage**: no personal data in browser storage beyond what is required (a guest cart token is an httpOnly cookie set by the backend; ADR-0006). Favorites/cart UI state may live in memory or the URL.
7. **Logs and analytics**: no names, phones, addresses, gift messages or order details in `console`, error trackers or analytics events. Analytics/session replay need an approved decision.
8. **Uploads** (admin, future): validate type and size on the client for UX; the backend is authoritative.
9. **Forms**: client validation is for usability; the backend validates authoritatively. Show generic messages for auth failures (do not reveal whether an email exists).
10. **Third-party scripts**: none today (fonts are self-hosted by `next/font`); any new script needs approval and a privacy review.
