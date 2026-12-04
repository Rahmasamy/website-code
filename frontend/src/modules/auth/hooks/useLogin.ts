"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { queryKeys } from "@/shared/lib/react-query/query-client";
import { loginUser } from "../services/login";
import type { LoginInput } from "../types/auth.types";

export function useLogin() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: LoginInput) => loginUser(input),
    onSuccess: ({ user }) => {
      queryClient.setQueryData(queryKeys.currentUser, user);
    },
  });
}
