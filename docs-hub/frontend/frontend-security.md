---
title: Frontend security and privacy
owner: DAFA Frontend
status: draft
last_verified: 2026-12-04
tags: [frontend, security, privacy]
related: [data-fetching-and-api-integration.md, ../architecture/api-design.md, ../architecture/nfrs.md]
---

# Frontend security and privacy

Skill: `frontend-security-and-privacy`. Backend counterpart: skill `backend-security-and-authorization`.

| Topic | Rule | Current state |
|---|---|---|
| Authentication | Backend sets httpOnly, SameSite cookies; frontend uses `credentials: "include"`; never touches tokens | Not integrated; auth forms are UI-only |
| Protected routes | Redirects for signed-out users are UX only; the backend authorizes every request | `proxy.ts` is a no-op (empty matcher) |
| Admin UI | Hidden links are not authorization; admin APIs require the `admin` role on the backend | `(dashboard)` placeholder |
| XSS | Render user/API text as text; no `dangerouslySetInnerHTML` with user or API content | No usage found |
| External links | `target="_blank"` with `rel="noopener noreferrer"` | Check Instagram/footer links when touched |
| Env variables | `NEXT_PUBLIC_*` is public: only the API base URL; `.env*` git-ignored | No env usage yet |
| Browser storage | No personal data or tokens in `localStorage`/`sessionStorage` | No storage usage |
| Logs / analytics | No names, phones, addresses, gift messages, order details | No analytics installed |
| Gift messages and addresses | Private: never in URLs, logs or analytics | — |
| Uploads | Client checks for UX only; backend validates type/size/access | Not built |
| Third-party scripts | None (fonts are self-hosted by `next/font`); new scripts need approval and privacy review | — |
| Auth errors | Generic messages (do not reveal whether an email exists) | Matches backend behavior |
