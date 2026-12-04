---
title: "Identity & Access module"
owner: DAFA Engineering
status: draft
last_verified: 2026-12-04
tags: [backend, module, auth, security]
related: [../README.md, ../customer-profiles/customer-profiles.md, ../../specs/authentication.md, ../../adr/0013-rotating-refresh-tokens.md, ../../architecture/api-design.md]
---

# Identity & Access module

> Reworked by the approved [authentication spec](../../specs/authentication.md) (ADR-0013). Backend code is implemented; tests are written and pending the new env settings. `/update-backend-docs` re-verifies this doc after QA.

## 1. Purpose and scope
Registration, email verification, login, password reset, sessions (access JWT + rotating refresh tokens), logout. Not responsible for profile data or role storage (Customer Profiles owns `users`); role checks live in the shared `authorize` guard.

## 2. Code location
`backend/src/app/auth/`: `routes.ts`, `controller/auth.controller.ts`, `service/{auth,otp,session}.service.ts`, `repository/{auth-otp,refresh-token}.repo.ts`, `entity/{auth-otp,refresh-token}.entity.ts`, `dto/auth.dto.ts`, `templates/otp-emails.ts`, `utils.ts`, `errors.ts`, `enums.ts`, `constants.ts`. Shared: `lib/auth/guard.ts` (`authenticate`, `authorize`, `requireUserId`), `lib/utils/cookie.ts` (`setSessionCookies`, `clearSessionCookies`).

## 3. Owned data
Migration `20261204120000_auth_otps_refresh_tokens_email_verification.ts`.
- `auth_otps`: user_id (cascade), purpose (`email_verification` | `password_reset`), otp_hash, failed_attempts, expires_at, consumed_at, invalidated_at, created_at; `idx_auth_otps_user_id_purpose`.
- `refresh_tokens`: user_id (cascade), family_id (UUID), token_hash (`uq_refresh_tokens_token_hash`), expires_at (sliding), family_expires_at (absolute), used_at, revoked_at, revoked_reason (`logout` | `logout_all` | `password_reset` | `reuse_detected`), created_at; indexes on user_id and family_id.

## 4. Use cases / application services
- `AuthService`: register (user + verification OTP in one transaction, email after commit), verifyEmail (consume OTP + mark verified + start session in one transaction), resendVerification, login, forgetPassword, resetPassword (consume OTP + change password + revoke all sessions in one transaction), refresh, logout, logoutAll.
- `OtpService`: `issue` (supersedes older codes of the purpose), `consume` (expiry, lock after `OTP_MAX_ATTEMPTS`, single use).
- `SessionService`: `start` (new family), `rotate` (row lock, grace window, reuse detection revokes the family), `revokeByToken`, `revokeAllForUser`.

## 5. Public interface (for other modules)
None (HTTP only). Shared guard functions in `lib/auth/guard.ts` are used by every module.

## 6. Dependencies
Customer Profiles (`UserService`: create, findForAuthentication, findActiveById, changePassword, markEmailVerified). Infrastructure: PostgreSQL, Redis (rate limits, idempotency), email provider.

## 7. Business rules and invariants
Spec rules 1 to 14. Key: verified email required to log in; OTPs hashed, single-use, 10-minute TTL, locked after 5 wrong attempts until a new code is requested; refresh tokens opaque, stored hashed, rotated on every use; reuse outside the 20-second grace window revokes the family; password reset revokes every session; no tokens in bodies or logs.

## 8. Authorization and validation
Public endpoints rate-limited per IP + email; `logout-all` requires `authenticate`. DTOs: email ≤ 254, phone 10 to 15 digits, strong password 8 to 72, OTP exactly 6 digits; unknown fields rejected.

## 9. Endpoints
`POST /api/auth/register`, `/verify-email`, `/resend-verification` (Idempotency-Key), `/login`, `/forget-password` (Idempotency-Key), `/reset-password`, `/refresh`, `/logout`, `/logout-all`. Status codes in the spec.

## 10. Configuration
`ACCESS_SECRET`, `ACCESS_EXPIRES_IN` (15m), `REFRESH_EXPIRES_IN` (7d), `REFRESH_ABSOLUTE_TTL` (30d), `REFRESH_REUSE_GRACE` (20s), `EMAIL_VERIFICATION_OTP_TTL`, `PASSWORD_RESET_OTP_TTL`, `OTP_MAX_ATTEMPTS`, `BCRYPT_SALT_ROUNDS`, `LOGIN_RATE_LIMIT_MAX_ATTEMPTS`, `LOGIN_RATE_LIMIT_WINDOW`, `IDEMPOTENCY_TTL`.

## 11. Errors
`IncorrectCredentialsError` (`INVALID_CREDENTIALS`, 401), `EmailNotVerifiedError` (`EMAIL_NOT_VERIFIED`, 403), `InvalidOTPError` (`INVALID_OTP`, 401), `OtpLockedError` (`OTP_LOCKED`, 403), `UserAlreadyExistsError` (`USER_ALREADY_EXISTS`, 409), `NotAuthenticatedError` (`NOT_AUTHENTICATED`, 401).

## 12. Side effects and observability
Emails: verification code, password-reset code. Logs (ids only): user registered, email verified, session started/ended, all sessions revoked, password reset requested/completed, OTP locked (warn), refresh token reuse detected (warn, with family id). Cookies: `access_token` (path `/`), `refresh_token` (path `/api/auth`), `session` (UX hint, path `/`).

## 13. Tests
`backend/src/test/unit/auth-tokens.test.ts`, `utils.test.ts`; `backend/src/test/integration/auth/auth.integration.ts` (acceptance criteria AC1 to AC13, cookie attributes, rate limits, single-use reset codes, health).

## 14. Open questions / planned changes
Google sign-in, device/session list, purge job for expired tokens and OTPs, cleanup of never-verified accounts.
