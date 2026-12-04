---
title: "ADR-0013: Rotating refresh tokens stored in PostgreSQL"
owner: DAFA Engineering
status: approved
last_verified: 2026-12-04
tags: [adr, security, auth, backend]
related: [../specs/authentication.md, ../architecture/api-design.md, ../architecture/data-model.md, 0001-modular-monolith.md]
---

# ADR-0013: Rotating refresh tokens stored in PostgreSQL

- **Status:** Accepted (2026-12-04)
- **Deciders:** Project owner

## Context

Today the refresh token is a stateless JWT valid for 7 days. It cannot be revoked (no logout, no "logout everywhere", no revocation after a password reset) and a stolen token cannot be detected. Tokens already travel only in httpOnly cookies.

## Decision

- **Access token**: short-lived JWT (15 minutes, `ACCESS_EXPIRES_IN`) in the httpOnly `access_token` cookie (path `/`). Stateless; not checked against the database.
- **Refresh token**: an opaque 256-bit random value in the httpOnly `refresh_token` cookie (path `/api/auth`). Only its SHA-256 hash is stored, in a `refresh_tokens` table owned by Identity & Access.
- **Session family**: each successful login/verification starts a family (`family_id`). Every refresh **rotates**: the presented token is marked used and a new token in the same family is issued.
- **Sliding + absolute expiry**: each new token expires `REFRESH_EXPIRES_IN` (7 days) after issue; the family can never outlive `REFRESH_ABSOLUTE_TTL` (30 days) from its start.
- **Reuse detection**: presenting a token that was already used (outside a short grace window, `REFRESH_REUSE_GRACE`, ~20 s, to tolerate parallel tabs) revokes the whole family and logs a security warning.
- **Revocation**: logout revokes the current family; "logout everywhere" and a successful password reset revoke all of the user's families.
- **Session hint**: an httpOnly `session` cookie (path `/`, value `1`, lifetime = refresh lifetime) lets the frontend proxy make UX-only redirect decisions; it carries no authority.

## Alternatives considered

- **Redis store**: faster, but Redis is a non-critical store in this architecture (ADR-0007); sessions would be lost on a Redis failure without persistence, and auditing is harder.
- **Stateless JWT refresh (status quo)**: no revocation or theft detection.
- **Server sessions only (no JWT)**: every request would hit the session store; unnecessary at this scale and a larger change.

## Consequences

- An access token remains valid until it expires (≤ 15 min) after logout; acceptable trade-off, kept short.
- `refresh_tokens` grows with logins; expired/revoked rows are purged by a scheduled cleanup (follow-up).
- One DB read and write per refresh (every ~15 minutes per active user): negligible at the planned scale (system design §2).
