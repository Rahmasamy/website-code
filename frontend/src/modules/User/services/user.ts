import { apiRequest } from "@/shared/api/api-client";
import { isApiError } from "@/shared/types/api-error";
import { USER_ENDPOINTS } from "../config/api.config";
import type { CurrentUser } from "../types/user.types";

const HTTP_UNAUTHORIZED = 401;

/** The signed-in user, or null when signed out (after the API client's automatic refresh attempt). */
export async function getCurrentUser(): Promise<CurrentUser | null> {
  try {
    return await apiRequest<CurrentUser>(USER_ENDPOINTS.ME);
  } catch (error) {
    if (isApiError(error) && error.status === HTTP_UNAUTHORIZED) return null;
    throw error;
  }
}
