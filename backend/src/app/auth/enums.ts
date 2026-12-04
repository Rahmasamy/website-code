export enum OtpPurpose {
    EMAIL_VERIFICATION = "email_verification",
    PASSWORD_RESET = "password_reset",
}

export enum RefreshTokenRevokedReason {
    LOGOUT = "logout",
    LOGOUT_ALL = "logout_all",
    PASSWORD_RESET = "password_reset",
    REUSE_DETECTED = "reuse_detected",
}
