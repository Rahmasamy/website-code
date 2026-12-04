/**
 * Pending password reset carried from the OTP page to the reset page during client-side navigation.
 * Kept in memory only (never localStorage/sessionStorage/URL): a reload clears it by design and the
 * user starts again from "forgot password".
 */
export interface PendingPasswordReset {
  email: string;
  otp: string;
}

let pendingReset: PendingPasswordReset | null = null;

export const passwordResetStore = {
  set(value: PendingPasswordReset): void {
    pendingReset = value;
  },
  get(): PendingPasswordReset | null {
    return pendingReset;
  },
  clear(): void {
    pendingReset = null;
  },
};
