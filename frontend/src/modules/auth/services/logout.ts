import { apiRequest } from "@/shared/api/api-client";
import { AUTH_ENDPOINTS } from "../config/api.config";

/** Ends the current session (idempotent). */
export function logout(): Promise<void> {
  return apiRequest<void>(AUTH_ENDPOINTS.LOGOUT, { method: "POST" });
}

/** Ends every session of the signed-in user on all devices. */
export function logoutAll(): Promise<void> {
  return apiRequest<void>(AUTH_ENDPOINTS.LOGOUT_ALL, { method: "POST" });
}
