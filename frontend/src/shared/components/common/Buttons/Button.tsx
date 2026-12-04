import React from "react";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "sage" | "rose";
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
  isLoading?: boolean;
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
}

export function Button({
  children,
  variant = "primary",
  size = "md",
  fullWidth = false,
  isLoading = false,
  icon,
  iconPosition = "right",
  className = "",
  disabled,
  ...props
}: ButtonProps) {
  const baseClasses =
    "inline-flex items-center justify-center font-medium transition-all duration-200 cursor-pointer select-none rounded-full disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-taupe-dark focus-visible:ring-offset-2";

  const sizeClasses = {
    sm: "py-2.5 px-4 text-small gap-1.5",
    md: "py-3 px-6 text-body gap-2",
    lg: "py-4 px-8 text-body md:text-h3 font-semibold gap-2.5",
  };

  const variantClasses = {
    primary:
      "bg-taupe-dark text-white hover:bg-[#5A453B] active:bg-[#4E3A31] shadow-soft hover:shadow-card",
    secondary:
      "bg-taupe text-white hover:bg-[#785E53] active:bg-[#685147]",
    outline:
      "bg-transparent border border-taupe-dark text-taupe-dark hover:bg-taupe-dark/5 active:bg-taupe-dark/10",
    ghost:
      "bg-transparent text-charcoal hover:bg-taupe-dark/10 active:bg-taupe-dark/15",
    sage:
      "bg-sage-dark text-white hover:bg-[#4D5A4A] active:bg-[#404D3E]",
    rose:
      "bg-rose text-charcoal hover:bg-[#C9A5A0] active:bg-[#B8948F]",
  };

  const widthClass = fullWidth ? "w-full" : "";

  return (
    <button
      className={`${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${widthClass} ${className}`}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <span className="inline-flex items-center gap-2">
          <svg
            className="animate-spin h-4 w-4"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="3"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
            />
          </svg>
          <span>جاري التحميل...</span>
        </span>
      ) : (
        <>
          {icon && iconPosition === "right" && (
            <span className="flex-shrink-0">{icon}</span>
          )}
          <span>{children}</span>
          {icon && iconPosition === "left" && (
            <span className="flex-shrink-0">{icon}</span>
          )}
        </>
      )}
    </button>
  );
}

export default Button;
