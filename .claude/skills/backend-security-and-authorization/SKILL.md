---
name: backend-security-and-authorization
description: DAFA security rules - authentication cookies, roles, ownership checks, validation, rate limiting, secrets, logging and privacy. Use when adding endpoints, handling user data, touching auth, or reviewing for security.
---

# Security and authorization (DAFA)

## Authentication (implemented)

- JWT access + refresh tokens in httpOnly, `SameSite=Lax` cookies (`secure` in production), set only by `lib/utils/cookie.ts`. Never return tokens in bodies, never store them in localStorage.
- Lifetimes, bcrypt rounds, OTP TTL and rate limits come from `env` (`lib/config/env.ts`).
- Password reset: hashed 6-digit OTP, constant-time comparison, single use (consumed atomically with the password change), response never reveals whether an email exists.
- Refresh re-reads the user, so deleted users lose access and role changes apply.

## Authorization

- Roles: `customer`, `admin` (`SystemRole`). Registration always creates customers; admins are created by the seed or by another admin (future).
- Every protected route: `authenticate`; admin routes: `authorize(SystemRole.ADMIN)`.
- **Ownership in the query**: `WHERE id = ? AND user_id = ?`; return 404 (not 403) for resources the caller does not own.
- Frontend hiding is cosmetic; the backend decides.

## Input and abuse

- Validate every body with a DTO (`forbidNonWhitelisted`), every param and query (whitelisted filters).
- Rate-limit login, password reset and any endpoint that sends email/SMS or is expensive (`lib/rate-limit/rateLimit.ts`).
- JSON body size limited by `JSON_BODY_LIMIT`. Uploads (future): validate type by content, size limits, private storage with signed URLs.
- `helmet` and a strict CORS allow-list with credentials are configured in `app.ts`.

## Secrets and logs

- Secrets only in `.env` files (never committed; agents are blocked from reading them). New variables go into `.env.example` with placeholders.
- The logger redacts keys matching password/secret/token/otp/authorization/cookie/api key, but do not rely on it: never pass request bodies, addresses, gift messages or personal data to logs. Log ids, not personal data.

## Privacy

Collect only what fulfillment needs; no real customer data in tests or seeds; AI tools never receive customer personal data unless an approved provider and purpose exist.
