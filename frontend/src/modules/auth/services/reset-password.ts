import { apiRequest } from "@/shared/api/api-client";
import { AUTH_ENDPOINTS } from "../config/api.config";
import type { MessageResult, ResetPasswordInput } from "../types/auth.types";

/** Sets a new password with the emailed code; the backend signs out every device. */
export function resetPassword(input: ResetPasswordInput): Promise<MessageResult> {
  return apiRequest<MessageResult>(AUTH_ENDPOINTS.RESET_PASSWORD, { method: "POST", body: input });
}
