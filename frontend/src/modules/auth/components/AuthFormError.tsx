import React from "react";

interface AuthFormErrorProps {
  message?: string | null;
}

/** Form-level error banner; announced to screen readers when it appears. */
export function AuthFormError({ message }: AuthFormErrorProps) {
  if (!message) return null;
  return (
    <p
      role="alert"
      className="rounded-xl border border-error/30 bg-error/5 px-4 py-3 text-small font-medium text-error text-right"
    >
      {message}
    </p>
  );
}

export default AuthFormError;
