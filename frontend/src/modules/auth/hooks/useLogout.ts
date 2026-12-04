"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { queryKeys } from "@/shared/lib/react-query/query-client";
import { logout, logoutAll } from "../services/logout";

/** Signs out this device. The local state is cleared even if the request fails (e.g. offline). */
export function useLogout() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: logout,
    onSettled: () => {
      queryClient.setQueryData(queryKeys.currentUser, null);
    },
  });
}

/** Signs out every device of the current user. */
export function useLogoutAll() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: logoutAll,
    onSuccess: () => {
      queryClient.setQueryData(queryKeys.currentUser, null);
    },
  });
}
