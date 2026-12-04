import { apiRequest } from "@/shared/api/api-client";
import { AUTH_ENDPOINTS } from "../config/api.config";
import type { EmailInput, MessageResult, SessionResult, VerifyEmailInput } from "../types/auth.types";

/** A correct code verifies the email and starts a session. */
export function verifyEmail(input: VerifyEmailInput): Promise<SessionResult> {
  return apiRequest<SessionResult>(AUTH_ENDPOINTS.VERIFY_EMAIL, { method: "POST", body: input });
}

/** Sends a new verification code (always answers success; no account enumeration). */
export function resendVerification(input: EmailInput, idempotencyKey: string): Promise<MessageResult> {
  return apiRequest<MessageResult>(AUTH_ENDPOINTS.RESEND_VERIFICATION, { method: "POST", body: input, idempotencyKey });
}
