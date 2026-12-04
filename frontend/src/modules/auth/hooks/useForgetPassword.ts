"use client";

import { useMutation } from "@tanstack/react-query";
import { createIdempotencyKey } from "@/shared/api/api-client";
import { requestPasswordReset } from "../services/forgot-password";
import type { EmailInput } from "../types/auth.types";

/** Requests a password-reset code; each call is a new user action with its own idempotency key. */
export function useForgetPassword() {
  return useMutation({
    mutationFn: (input: EmailInput) => requestPasswordReset(input, createIdempotencyKey()),
  });
}
