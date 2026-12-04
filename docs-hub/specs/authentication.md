---
title: "Spec: Authentication (register, email OTP, login, password reset, rotating refresh, logout)"
owner: DAFA Engineering
status: approved
last_verified: 2026-12-04
tags: [spec, auth, backend, frontend, security]
related: [../adr/0013-rotating-refresh-tokens.md, ../architecture/api-design.md, ../architecture/data-model.md, ../frontend/data-fetching-and-api-integration.md, ../quality/backend-testing-strategy.md, ../quality/frontend-testing-strategy.md]
---

# Spec: Authentication

**Tracks:** Backend first (this approval), Frontend after a separate approval gate. Decision: [ADR-0013](../adr/0013-rotating-refresh-tokens.md).

---

## Shared

### 1. Problem and value

Customers need a trustworthy account flow to order gifts, save addresses and favorites, and track orders; admins need secure access to the dashboard. Today refresh tokens cannot be revoked, there is no logout, and emails are never verified (bad emails break order and reset emails).

### 2. Actors and user stories

- **Guest**: register with name, email, phone, password; verify my email with a code; then I am signed in.
- **Customer**: log in; stay signed in for up to 7 days of inactivity on my device; reset my password with an emailed code; log out; log out of all devices.
- **Admin**: same flows; admin authorization is enforced by role (no separate login).
- **Attacker** (negative): cannot enumerate accounts through login/reset, cannot brute-force codes, cannot keep using a stolen refresh token without detection.

### 3. Scope and non-goals

**In scope:** register (unverified), email-verification OTP + resend, login (verified only), forgot/reset password (existing, hardened), rotating refresh with reuse detection, logout, logout everywhere, current user (`GET /api/user/me`, exists).
**Non-goals:** Google sign-in, change email, MFA, device/session list UI, admin-specific session policy, account deletion.

### 4. Business rules and invariants

1. Public registration always creates a `customer`; roles are never client-controlled (existing).
2. A new account is **unverified** (`email_verified_at IS NULL`) and receives a 6-digit email OTP. No session is created at registration.
3. A correct, unexpired, unconsumed verification OTP sets `email_verified_at`, consumes the OTP and **starts a session**.
4. Login succeeds only with correct credentials **and** a verified email. Wrong email and wrong password return the same error. A correct password on an unverified account returns `EMAIL_NOT_VERIFIED` (no enumeration: the password must be right).
5. Resend-verification and forgot-password always answer success, whether or not the email exists or is already verified; they send email only when applicable.
6. OTPs are 6 digits, stored as SHA-256 hashes, single-use, expire after their TTL (10 min), and are **locked after 5 wrong attempts** (`OTP_MAX_ATTEMPTS`); requesting a new code invalidates previous unconsumed codes of the same purpose.
7. A successful password reset consumes the OTP, changes the password and **revokes all of the user's sessions** atomically.
8. Access tokens live 15 minutes; refresh tokens are opaque, stored hashed, and rotate on every refresh.
9. A session (family) slides: each refresh extends it by 7 days from that refresh, but never beyond 30 days from the family's start.
10. Presenting an already-used refresh token outside the 20-second grace window revokes the entire family (reuse detection) and logs a security warning. Inside the grace window it returns `NOT_AUTHENTICATED` without revoking (the parallel request already received the new token).
11. Logout revokes the current family (identified by the refresh cookie) and clears all auth cookies; it succeeds even when the access token has expired or no cookie is present (idempotent).
12. Logout everywhere requires a valid access token and revokes all of the user's active families.
13. Tokens never appear in response bodies, URLs or logs; cookies are httpOnly, `SameSite=Lax`, `Secure` in production.
14. All lifetimes, attempt limits and rate limits come from configuration.

### 5. API contract

Envelope and error format per [api-design.md](../architecture/api-design.md). Cookies: `access_token` (path `/`, 15 min), `refresh_token` (path `/api/auth`, 7 days sliding), `session` (path `/`, value `1`, same lifetime as refresh; UX hint only).

| Method | Path | Auth | Request body | Success | Errors |
|---|---|---|---|---|---|
| POST | `/api/auth/register` | public, rate-limited | `{ name, email, phone, password }` | **201** `{ user, verificationRequired: true }`; sends OTP; **no cookies** | 400 `VALIDATION_FAILED`, 409 `USER_ALREADY_EXISTS`, 429 |
| POST | `/api/auth/verify-email` | public, rate-limited | `{ email, otp }` | **200** `{ user }` + sets all cookies | 400, 401 `INVALID_OTP`, 403 `OTP_LOCKED`, 429 |
| POST | `/api/auth/resend-verification` | public, rate-limited, `Idempotency-Key` required | `{ email }` | **200** `{ message }` always | 400, 429 |
| POST | `/api/auth/login` | public, rate-limited | `{ email, password }` | **200** `{ user }` + sets all cookies | 401 `INVALID_CREDENTIALS`, 403 `EMAIL_NOT_VERIFIED`, 429 |
| POST | `/api/auth/forget-password` | public, rate-limited, `Idempotency-Key` required | `{ email }` | **200** `{ message }` always | 400, 429 |
| POST | `/api/auth/reset-password` | public, rate-limited | `{ email, otp, newPassword }` | **200** `{ message }`; revokes all sessions; clears cookies | 400, 401 `INVALID_OTP`, 403 `OTP_LOCKED`, 429 |
| POST | `/api/auth/refresh` | `refresh_token` cookie | — | **200** `{ refreshed: true }` + rotated cookies | 401 `NOT_AUTHENTICATED` (missing, unknown, expired, revoked or reused; cookies cleared) |
| POST | `/api/auth/logout` | `refresh_token` cookie (optional) | — | **204**; cookies cleared | — |
| POST | `/api/auth/logout-all` | access cookie | — | **204**; all sessions revoked; cookies cleared | 401 |
| GET | `/api/user/me` | access cookie | — | 200 profile incl. `emailVerified` | 401 |

`user` = `{ id, email, name, phone, systemRole, emailVerified, createdAt }`.
Note: a locked OTP returns **403 `OTP_LOCKED`** ("too many attempts, request a new code").

### 6. Acceptance criteria

- AC1: Given a new email, when I register, then I get 201 with `verificationRequired: true`, an OTP email is sent, and no auth cookies are set.
- AC2: Given an unverified account, when I submit the right OTP, then my email is verified, cookies are set, and `GET /api/user/me` returns me.
- AC3: Given an unverified account with the right password, when I log in, then I get 403 `EMAIL_NOT_VERIFIED` and no cookies.
- AC4: Given wrong email or wrong password, when I log in, then both responses are 401 `INVALID_CREDENTIALS`.
- AC5: Given 5 wrong OTP attempts, when I try again (even with the right code), then I get 403 `OTP_LOCKED` until I request a new code.
- AC6: Given a valid session, when I call refresh, then I receive new access and refresh cookies and the old refresh token is marked used.
- AC7: Given a refresh token already used more than 20 s ago, when it is presented, then the family is revoked and the newest token of that family no longer works.
- AC8: Given a session older than 30 days (absolute) or idle more than 7 days, when I refresh, then I get 401 and cookies are cleared.
- AC9: Given I log out, then my refresh token no longer works and cookies are cleared; logout without cookies returns 204.
- AC10: Given two devices signed in, when I log out everywhere on one, then refresh fails on both.
- AC11: Given a successful password reset, then all previous sessions fail to refresh.
- AC12: Forgot-password and resend-verification return the same 200 response for existing, unverified and unknown emails.
- AC13: No response body contains tokens or password hashes.

### 7. Assumptions and open questions

- Assumed: 409 on duplicate registration is acceptable (registration inherently reveals existing emails; mitigated by rate limits).
- Assumed: unverified accounts older than N days are not auto-deleted in this feature (follow-up).
- Frontend open question (decide before `/develop-frontend`, D23): plain `fetch` + React state for auth vs adopting TanStack Query now.

---

## Backend part

### Data changes (owner: Identity & Access unless noted)

**Changes an existing table (approval of this spec authorizes it):**

1. `users` (Customer Profiles): add `email_verified_at TIMESTAMPTZ NULL` (no default). Existing rows: set to `created_at` in the migration (they were created before verification existed).
2. Replace `password_resets` with a general **`auth_otps`** table (dev/test data only exists; migration drops `password_resets`):

| Column | Type | Notes |
|---|---|---|
| id | BIGSERIAL PK | |
| user_id | BIGINT NOT NULL | `fk_auth_otps_user_id` → users ON DELETE CASCADE |
| purpose | VARCHAR(30) NOT NULL | `chk_auth_otps_purpose`: `email_verification`, `password_reset` |
| otp_hash | CHAR(64) NOT NULL | SHA-256 |
| failed_attempts | SMALLINT NOT NULL | set to 0 explicitly on insert |
| expires_at | TIMESTAMPTZ NOT NULL | |
| consumed_at | TIMESTAMPTZ NULL | |
| invalidated_at | TIMESTAMPTZ NULL | superseded by a newer code or locked |
| created_at | TIMESTAMPTZ NOT NULL | |

Index `idx_auth_otps_user_id_purpose` on `(user_id, purpose)`.

3. New **`refresh_tokens`**:

| Column | Type | Notes |
|---|---|---|
| id | BIGSERIAL PK | |
| user_id | BIGINT NOT NULL | `fk_refresh_tokens_user_id` → users ON DELETE CASCADE |
| family_id | UUID NOT NULL | session family |
| token_hash | CHAR(64) NOT NULL | `uq_refresh_tokens_token_hash` |
| expires_at | TIMESTAMPTZ NOT NULL | sliding expiry of this token |
| family_expires_at | TIMESTAMPTZ NOT NULL | absolute cap, copied from the family's first token |
| used_at | TIMESTAMPTZ NULL | set when rotated |
| revoked_at | TIMESTAMPTZ NULL | |
| revoked_reason | VARCHAR(20) NULL | `chk_refresh_tokens_revoked_reason`: `logout`, `logout_all`, `password_reset`, `reuse_detected` |
| created_at | TIMESTAMPTZ NOT NULL | |

Indexes: `idx_refresh_tokens_user_id`, `idx_refresh_tokens_family_id`. No IP/user-agent stored (data minimization; a future device list would need a spec).

### Module ownership and calls

- Identity & Access (`app/auth`): owns `auth_otps`, `refresh_tokens`; new `AuthOtpRepository`, `RefreshTokenRepository` (replacing `PasswordResetRepository`), `SessionService` (issue, rotate, revoke) inside the auth module.
- Customer Profiles (`app/user`): `UserService` gains `markEmailVerified(userId, trx?)`; user entity/profile gain `emailVerifiedAt`/`emailVerified`. Auth calls only `UserService`.
- Rotation and reuse revocation run in a transaction with `SELECT … FOR UPDATE` on the presented token row.

### Configuration (all required; added to `.env.example`)

`ACCESS_EXPIRES_IN=15m` (changed from 1h) · `REFRESH_EXPIRES_IN=7d` · `REFRESH_ABSOLUTE_TTL=30d` · `REFRESH_REUSE_GRACE=20s` · `EMAIL_VERIFICATION_OTP_TTL=10m` · `PASSWORD_RESET_OTP_TTL=10m` (exists) · `OTP_MAX_ATTEMPTS=5` · existing `LOGIN_RATE_LIMIT_*` reused for login, register, verify, resend and reset limiters (per IP + email).

### Errors and edge cases

- New error codes: `EMAIL_NOT_VERIFIED` (403), `OTP_LOCKED` (403).
- Verify for an already-verified email: 401 `INVALID_OTP` (no state leak).
- Concurrent refreshes in the grace window: second gets 401 without revocation; the frontend retries the original request with the cookie already updated by the first refresh.
- Password change does not affect other users' sessions; deleted users (`deleted_at`) cannot refresh.
- Email send failure during register: account remains unverified; error logged; user can resend.

### Backend test plan

- Unit: token generation/hashing, sliding vs absolute expiry computation, OTP attempt/lock logic.
- Integration (Supertest, real DB/Redis): AC1–AC13; rate limits on new endpoints; cookies attributes (httpOnly, path, SameSite); no tokens in bodies; logout idempotent.

### Backend docs to update

`api-design.md` (endpoints, cookies, error codes), `data-model.md` (`users.email_verified_at`, `auth_otps`, `refresh_tokens`), `module-boundaries.md` (auth tables, `UserService.markEmailVerified`), `system-design.md` §3 (logout built), `.env.example`, `backend-quickstart.md` (new env vars), `nfrs.md` (NFR-SEC rows).

---

## Frontend part (status: draft, awaiting approval; backend part approved and built)

Decisions: [ADR-0015](../adr/0015-frontend-data-layer-and-api-proxy.md) (TanStack Query, same-origin `/api`). Scope (owner, 2026-12-04): full auth flow (login, register, verify-email OTP + resend, forgot/reset password, logout, logout everywhere, signed-in navbar, protected routes). The Google sign-in buttons and the "Remember me" checkbox are removed (no backend support; sessions are always 7 days sliding).

### Files (existing placeholders are filled; new files only inside existing module folders)

| Layer | File | Content |
|---|---|---|
| Config | `frontend/next.config.ts` | Add a rewrite `/api/:path*` → `${BACKEND_URL}/api/:path*` (keeps existing redirects); fails clearly if `BACKEND_URL` is missing |
| Config | `frontend/.env.example` (new, committed) + `.gitignore` exception | `BACKEND_URL=http://localhost:5000` (server-only) |
| Dependency | `@tanstack/react-query` | the only new package |
| API | `src/shared/api/api-client.ts` | `apiRequest<T>()`: relative `/api` URLs, `credentials: "include"`, JSON, envelope parsing, `ApiError`, single-flight refresh + one retry on 401 for non-`/auth/*` paths, optional `Idempotency-Key` |
| API | `src/shared/api/env.ts` | API path prefix constant (no secrets, no base URL in the browser) |
| Types | `src/shared/types/api-error.ts` | `ApiError` class, `ApiErrorCode` union (backend codes in use), `FieldError` |
| Utils | `src/shared/lib/utils/Error/get-error-message.ts` | Arabic message per error code; `fieldErrors(error)` from `VALIDATION_FAILED.details` |
| Query | `src/shared/lib/react-query/query-client.ts` | `makeQueryClient()` (no retries on 4xx), shared query keys |
| Provider | `src/providers/query-provider.tsx` | `"use client"` `QueryClientProvider`; wrapped around `children` in `src/app/layout.tsx` |
| Auth types | `src/modules/auth/types/auth.types.ts` | inputs for every endpoint, `AuthUser` |
| Auth config | `src/modules/auth/config/api.config.ts` | endpoint paths |
| Auth services | `src/modules/auth/services/{register,login,verify-otp,forgot-password,reset-password,logout}.ts` | one typed function per endpoint (verify + resend; logout + logout-all) |
| Auth hooks | `src/modules/auth/hooks/{useRegister,useLogin,useVerifyOtp,useForgetPassword,useResetPassword}.ts` + new `useLogout.ts` | `useMutation` wrappers; success updates/invalidates the current-user query |
| Reset state | `src/modules/auth/store/auth.store.ts` | in-memory pending reset `{email, otp}` carried from the OTP page to the reset page (never persisted; lost on reload by design) |
| User | `src/modules/User/{types/user.types.ts, services/user.ts}` + new `src/modules/User/hooks/useCurrentUser.ts` | `GET /api/user/me` query; 401 → signed out (`null`) |
| Components | `RegisterForm`, `LoginForm`, `VerifyOtpForm`, `ForgotPasswordForm`, `ResetPasswordForm`, `StepSuccess` | replace `setTimeout` placeholders with hooks; map API errors to fields/banners; remove Google buttons and Remember me |
| Navigation | `src/modules/Navbar/Navbar.tsx` | show the profile link when signed in, the login link otherwise |
| Profile | `src/modules/Profile/ProfilePage.tsx` | wire "تسجيل الخروج" to logout; add "تسجيل الخروج من كل الأجهزة" |
| Proxy | `frontend/proxy.ts` | matcher `/profile`, `/favorites`, `/checkout`, `/dashboard`: no `session` cookie → redirect `/login?next=<path>` (UX only) |

`src/modules/User/hooks/` is a new sub-folder inside an existing module, following the documented module convention (`components/ hooks/ services/ types/`); approving this part approves it.

### Behavior

- **Register** → 201 → `/verify-otp?flow=register&email=…` (email only, never the code). 409 → "this email or phone is already registered" with a link to login.
- **Verify (register flow)** → `POST /verify-email` → cookies set → current user cached → redirect to `next` (validated relative path) or `/profile`. Resend → `POST /resend-verification` with a new `Idempotency-Key`, restarts the existing 45 s countdown. `INVALID_OTP` → field error; `OTP_LOCKED` → "too many attempts, request a new code" with resend focused.
- **Login** → 200 → redirect to `next` or `/profile`. `EMAIL_NOT_VERIFIED` → send to `/verify-otp?flow=register&email=…` and trigger a resend. `INVALID_CREDENTIALS` → generic message (no field hint).
- **Forgot** → `POST /forget-password` (Idempotency-Key per submit, reused on retry) → `/verify-otp?flow=reset&email=…`. **Verify (reset flow)** stores `{email, otp}` in memory → `/reset-password`. **Reset** → `POST /reset-password` → success step → `/login`. A wrong or expired code at reset sends the user back to the OTP page with the error. Missing in-memory state (reload) → back to forgot password.
- **Logout** → `POST /logout` → current user cleared → `/login`. **Logout everywhere** → `POST /logout-all` → same.
- **Rate limited (429)** → message with the `Retry-After` seconds; submit disabled meanwhile.
- **Session expiry**: any 401 on a non-auth request triggers one refresh; if refresh fails, the user becomes signed out and protected pages redirect to login.
- All submit buttons use `Button isLoading` (prevents double submit); errors are announced (`role="alert"`), fields keep their values; layout stays RTL with LTR email/phone/OTP inputs.

### Acceptance criteria (frontend)

- FE1: Register with valid data navigates to the OTP page; the right code signs the user in and the navbar shows the profile link.
- FE2: Login with an unverified account lands on the OTP page with a new code sent; with wrong credentials shows the generic error without clearing the email.
- FE3: Forgot → OTP → reset → login works end to end; a wrong code shows an error and returns to the OTP step.
- FE4: Logout (and logout everywhere) returns to `/login`; the navbar shows the login link; `/profile` then redirects to `/login?next=/profile`.
- FE5: After login with `?next=/checkout`, the user lands on `/checkout`; an absolute or external `next` is ignored.
- FE6: When the access token expires, the next API call refreshes transparently (one refresh for concurrent calls) and succeeds.
- FE7: Validation errors from the API appear under the matching fields; 429 shows the retry time.
- FE8: No token or OTP is stored in localStorage/sessionStorage or appears in a URL.
- FE9: Google buttons and Remember me are gone; typecheck, unit/component tests, build and e2e pass.

### Frontend test plan

- Unit: `api-client` (envelope parsing, `ApiError`, single-flight refresh, no refresh for `/auth/*`), `get-error-message`, safe `next` redirect helper.
- Component (Vitest + Testing Library, mocked services): LoginForm (generic error, unverified redirect, loading state), RegisterForm (field errors from API details), VerifyOtpForm (locked state, resend), ResetPasswordForm (missing state → redirect).
- E2E (Playwright, `page.route` mocking the documented responses): register → verify → profile; login unverified → verify; forgot → reset → login; logout + protected redirect.
- Manual QA against the real backend (Docker stack): FE1–FE8 with real cookies and emails captured from logs.

### Frontend docs to update

`data-fetching-and-api-integration.md`, `state-and-forms.md`, `nextjs-routing-and-rendering.md` (rewrite + proxy matcher), `frontend-security.md`, `existing-folder-structure.md`, `frontend-quickstart.md` (`BACKEND_URL`), `storefront-requirements.md`, `frontend/CLAUDE.md` (stack: TanStack Query).
