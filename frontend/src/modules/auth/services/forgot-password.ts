import { apiRequest } from "@/shared/api/api-client";
import { AUTH_ENDPOINTS } from "../config/api.config";
import type { EmailInput, MessageResult } from "../types/auth.types";

/** Emails a password-reset code if the account exists (always answers success). */
export function requestPasswordReset(input: EmailInput, idempotencyKey: string): Promise<MessageResult> {
  return apiRequest<MessageResult>(AUTH_ENDPOINTS.FORGET_PASSWORD, { method: "POST", body: input, idempotencyKey });
}
