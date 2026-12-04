"use client";

import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "@/shared/lib/react-query/query-client";
import { getCurrentUser } from "../services/user";

/** Who is signed in. `user` is null when signed out; undefined while the first check is loading. */
export function useCurrentUser() {
  const query = useQuery({
    queryKey: queryKeys.currentUser,
    queryFn: getCurrentUser,
  });
  return {
    user: query.data,
    isSignedIn: Boolean(query.data),
    isLoading: query.isPending,
  };
}
