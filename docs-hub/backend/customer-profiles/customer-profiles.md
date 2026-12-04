---
title: "Customer Profiles module"
owner: DAFA Engineering
status: draft
last_verified: 2026-12-04
tags: [backend, module]
related: [../README.md, ../authentication/identity-and-access.md, ../../architecture/module-boundaries.md, ../../architecture/data-model.md]
---

# Customer Profiles module

## 1. Purpose and scope
Owns user accounts (identity record, profile fields, role, email-verification state) and customers' saved delivery addresses. Planned: favorites (ADR-0012). Not responsible for credential flows, sessions or OTPs (Identity & Access).

## 2. Code location
- `backend/src/app/user/`: `controller/user.controller.ts`, `service/user.service.ts`, `repository/users.repo.ts`, `dto/user.dto.ts`, `entity/user.entity.ts`, `enums.ts` (`SystemRole`), `constants.ts` (`USER_LIMITS`), `errors.ts`, `routes.ts`.
- `backend/src/app/customer-address/`: `controller/`, `service/customer-address.service.ts`, `repository/customer-address.repo.ts`, `dto/`, `entity/`, `enums.ts` (`AddressType`), `constants.ts` (`ADDRESS_LIMITS`), `errors.ts`, `routes.ts`.

## 3. Owned data
- `users`: id, email (`uq_users_email`), phone (`uq_users_phone`), name, password_hash, system_role (`customer` | `admin`), email_verified_at, created_at, updated_at, deleted_at.
- `customer_addresses`: user_id (`fk_customer_addresses_user_id`, cascade), label, country, city, street, building, apartment_number, type, lat, lng, is_default (`uq_customer_addresses_user_id_default`, partial), timestamps.
- Planned: `favorites` (system design §4).

## 4. Use cases / application services
- `UserService.create(data, trx?)`: rejects duplicate email/phone (409), hashes password, inserts an unverified user.
- `UserService.getByUserId`, `updateProfile` (409 if phone taken).
- `UserService.findForAuthentication(email)`, `findActiveById(id)`, `markEmailVerified(userId, trx?)`, `changePassword(userId, newPassword, trx?)`.
- `CustomerAddressService.getByUserId`, `create`, `update`, `remove`: default-address switching in one transaction.

## 5. Public interface (for other modules)
`UserService` methods above and the `User` entity / `UserProfile` type they return (`UserProfile` includes `emailVerified`); `SystemRole`; `USER_LIMITS`.

## 6. Dependencies
None on other business modules. Infrastructure: PostgreSQL (`TOKENS.Db`). Planned favorites will read Catalog / Gift Boxes services to validate items.

## 7. Business rules and invariants
1. Email and phone are unique across users.
2. Public registration creates only `customer`; `admin` is created by the seed.
3. Soft-deleted users (`deleted_at`) are invisible to all lookups.
4. At most one default address per user.
5. A customer can only read or change their own addresses (foreign address → 404).

## 8. Authorization and validation
All endpoints require `authenticate`. DTOs: name ≤ 100, phone 10 to 15 digits, address fields with `ADDRESS_LIMITS`, lat/lng validated, unknown fields rejected.

## 9. Endpoints
| Method | Path | Notes |
|---|---|---|
| GET / PATCH | `/api/user/me` | profile incl. `emailVerified`; 409 on phone conflict |
| GET / POST | `/api/customer/addresses` | POST supports `Idempotency-Key` |
| PATCH / DELETE | `/api/customer/addresses/:addressId` | 404 if not owned; DELETE 204 |

## 10. Configuration
`BCRYPT_SALT_ROUNDS` (via `hashPassword`).

## 11. Errors
`UserNotFoundError` (`USER_NOT_FOUND`), `UserAlreadyExistsError` (`USER_ALREADY_EXISTS`, defined in auth), `AddressNotFoundError` (`ADDRESS_NOT_FOUND`), `ValidationError`.

## 12. Side effects and observability
No emails. Never logs addresses or personal data.

## 13. Tests
Covered indirectly by auth integration tests; dedicated profile/address integration tests are a follow-up.

## 14. Open questions / planned changes
Favorites (D22, ADR-0012); `customers` profile table (D12).
