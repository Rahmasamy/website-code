/** Column length limits for `users`; keep in sync with the migration. */
export const USER_LIMITS = {
    EMAIL_MAX: 254,
    NAME_MAX: 100,
    PHONE_MIN: 10,
    PHONE_MAX: 15,
} as const;

export const USERS_TABLE = "users";
