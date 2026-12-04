"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createIdempotencyKey } from "@/shared/api/api-client";
import { queryKeys } from "@/shared/lib/react-query/query-client";
import { resendVerification, verifyEmail } from "../services/verify-otp";
import type { EmailInput, VerifyEmailInput } from "../types/auth.types";

/** Verifies the registration email code; success starts a session. */
export function useVerifyEmail() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: VerifyEmailInput) => verifyEmail(input),
    onSuccess: ({ user }) => {
      queryClient.setQueryData(queryKeys.currentUser, user);
    },
  });
}

/** Sends a new verification code; each call is a new user action with its own idempotency key. */
export function useResendVerification() {
  return useMutation({
    mutationFn: (input: EmailInput) => resendVerification(input, createIdempotencyKey()),
  });
}
