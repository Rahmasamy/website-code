import { QueryClient } from "@tanstack/react-query";
import { isApiError } from "@/shared/types/api-error";

const MAX_QUERY_RETRIES = 2;
const DEFAULT_STALE_TIME_MS = 60_000;
const CLIENT_ERROR_MIN = 400;
const CLIENT_ERROR_MAX = 499;

/** Shared query keys so every feature reads and invalidates the same cache entries. */
export const queryKeys = {
  currentUser: ["user", "me"] as const,
};

function isClientError(error: unknown): boolean {
  return isApiError(error) && error.status >= CLIENT_ERROR_MIN && error.status <= CLIENT_ERROR_MAX;
}

export function makeQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: DEFAULT_STALE_TIME_MS,
        // 4xx answers will not change on retry; network and 5xx errors get a couple of retries.
        retry: (failureCount, error) => !isClientError(error) && failureCount < MAX_QUERY_RETRIES,
      },
      mutations: {
        retry: false,
      },
    },
  });
}
