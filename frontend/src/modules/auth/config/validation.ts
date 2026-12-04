/**
 * Client-side checks mirroring the backend DTO rules (backend/src/app/auth/dto/auth.dto.ts) for
 * immediate feedback. The backend remains authoritative.
 */
export const PASSWORD_MIN_LENGTH = 8;
export const PASSWORD_MAX_LENGTH = 72;
export const PHONE_MIN_LENGTH = 10;
export const PHONE_MAX_LENGTH = 15;
export const OTP_LENGTH = 6;

export const PASSWORD_RULES_MESSAGE = `من ${PASSWORD_MIN_LENGTH} إلى ${PASSWORD_MAX_LENGTH} حرفاً، وتشمل حرفاً إنجليزياً كبيراً وصغيراً ورقماً ورمزاً`;

const DIGITS_ONLY = /^\d+$/;

export function isStrongPassword(value: string): boolean {
  return (
    value.length >= PASSWORD_MIN_LENGTH &&
    value.length <= PASSWORD_MAX_LENGTH &&
    /[a-z]/.test(value) &&
    /[A-Z]/.test(value) &&
    /\d/.test(value) &&
    /[^A-Za-z0-9]/.test(value)
  );
}

export function isValidPhone(value: string): boolean {
  return DIGITS_ONLY.test(value) && value.length >= PHONE_MIN_LENGTH && value.length <= PHONE_MAX_LENGTH;
}

export function isValidOtp(value: string): boolean {
  return DIGITS_ONLY.test(value) && value.length === OTP_LENGTH;
}
