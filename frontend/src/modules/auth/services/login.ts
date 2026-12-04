import { apiRequest } from "@/shared/api/api-client";
import { AUTH_ENDPOINTS } from "../config/api.config";
import type { LoginInput, SessionResult } from "../types/auth.types";

/** Starts a session (the backend sets httpOnly cookies). */
export function loginUser(input: LoginInput): Promise<SessionResult> {
  return apiRequest<SessionResult>(AUTH_ENDPOINTS.LOGIN, { method: "POST", body: input });
}
