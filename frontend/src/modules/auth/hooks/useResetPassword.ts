"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { queryKeys } from "@/shared/lib/react-query/query-client";
import { resetPassword } from "../services/reset-password";
import type { ResetPasswordInput } from "../types/auth.types";

/** A successful reset signs out every device, including this one. */
export function useResetPassword() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: ResetPasswordInput) => resetPassword(input),
    onSuccess: () => {
      queryClient.setQueryData(queryKeys.currentUser, null);
    },
  });
}
