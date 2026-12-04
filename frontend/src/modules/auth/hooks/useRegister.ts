"use client";

import { useMutation } from "@tanstack/react-query";
import { registerUser } from "../services/register";
import type { RegisterInput } from "../types/auth.types";

/** Registration creates an unverified account; no session until the email code is verified. */
export function useRegister() {
  return useMutation({
    mutationFn: (input: RegisterInput) => registerUser(input),
  });
}
