/** Backend auth endpoints (relative to the /api prefix). */
export const AUTH_ENDPOINTS = {
  REGISTER: "/auth/register",
  VERIFY_EMAIL: "/auth/verify-email",
  RESEND_VERIFICATION: "/auth/resend-verification",
  LOGIN: "/auth/login",
  FORGET_PASSWORD: "/auth/forget-password",
  RESET_PASSWORD: "/auth/reset-password",
  LOGOUT: "/auth/logout",
  LOGOUT_ALL: "/auth/logout-all",
} as const;

/** Frontend auth pages (the (auth) route group). */
export const AUTH_ROUTES = {
  LOGIN: "/login",
  REGISTER: "/register",
  VERIFY_OTP: "/verify-otp",
  FORGOT_PASSWORD: "/forgot-password",
  RESET_PASSWORD: "/reset-password",
  /** Where users land after signing in when no safe `next` is given. */
  AFTER_SIGN_IN: "/profile",
} as const;

export function verifyOtpUrl(flow: "register" | "reset", email: string): string {
  const params = new URLSearchParams({ flow, email });
  return `${AUTH_ROUTES.VERIFY_OTP}?${params.toString()}`;
}
