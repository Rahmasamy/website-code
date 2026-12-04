import type { CurrentUser } from "@/modules/User/types/user.types";

/** Request bodies (docs-hub/specs/authentication.md, API contract). */
export interface RegisterInput {
  name: string;
  email: string;
  phone: string;
  password: string;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface VerifyEmailInput {
  email: string;
  otp: string;
}

export interface EmailInput {
  email: string;
}

export interface ResetPasswordInput {
  email: string;
  otp: string;
  newPassword: string;
}

/** Responses. */
export interface RegisterResult {
  user: CurrentUser;
  verificationRequired: true;
}

export interface SessionResult {
  user: CurrentUser;
}

export interface MessageResult {
  message: string;
}

/** The two flows that use the OTP page. */
export type OtpFlow = "register" | "reset";
