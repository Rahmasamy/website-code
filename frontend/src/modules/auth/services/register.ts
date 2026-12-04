import { apiRequest } from "@/shared/api/api-client";
import { AUTH_ENDPOINTS } from "../config/api.config";
import type { RegisterInput, RegisterResult } from "../types/auth.types";

/** Creates an unverified customer; the backend emails a verification code. Sets no cookies. */
export function registerUser(input: RegisterInput): Promise<RegisterResult> {
  return apiRequest<RegisterResult>(AUTH_ENDPOINTS.REGISTER, { method: "POST", body: input });
}
