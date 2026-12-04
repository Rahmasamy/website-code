import React from "react";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
}

export function Input({
  label,
  error,
  helperText,
  icon,
  iconPosition = "right",
  className = "",
  id,
  ...props
}: InputProps) {
  const inputId = id || (label ? label.replace(/\s+/g, "-") : undefined);

  return (
    <div className="flex flex-col gap-1.5 w-full text-right">
      {label && (
        <label
          htmlFor={inputId}
          className="text-small font-medium text-charcoal select-none"
        >
          {label}
        </label>
      )}

      <div className="relative flex items-center">
        {icon && iconPosition === "right" && (
          <div className="absolute right-3.5 flex items-center pointer-events-none text-text-muted">
            {icon}
          </div>
        )}

        <input
          id={inputId}
          className={`w-full h-11 px-4 bg-white text-charcoal placeholder:text-text-muted/60 border rounded-full text-body transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-taupe-dark focus:border-taupe-dark disabled:bg-cream disabled:cursor-not-allowed ${
            error
              ? "border-error focus:ring-error"
              : "border-border hover:border-taupe"
          } ${icon && iconPosition === "right" ? "pr-10" : ""} ${
            icon && iconPosition === "left" ? "pl-10" : ""
          } ${className}`}
          {...props}
        />

        {icon && iconPosition === "left" && (
          <div className="absolute left-3.5 flex items-center pointer-events-none text-text-muted">
            {icon}
          </div>
        )}
      </div>

      {error ? (
        <span className="text-caption text-error font-medium">{error}</span>
      ) : helperText ? (
        <span className="text-caption text-text-muted">{helperText}</span>
      ) : null}
    </div>
  );
}

export default Input;
