import React from "react";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "sage" | "rose" | "taupe" | "cream" | "primary" | "outline";
  size?: "sm" | "md";
  children: React.ReactNode;
}

export function Badge({
  children,
  variant = "sage",
  size = "md",
  className = "",
  ...props
}: BadgeProps) {
  const baseClasses =
    "inline-flex items-center justify-center font-medium rounded-full select-none transition-colors";

  const sizeClasses = {
    sm: "px-2.5 py-0.5 text-caption",
    md: "px-3.5 py-1 text-small",
  };

  const variantClasses = {
    sage: "bg-sage-light text-sage-dark border border-sage/30",
    rose: "bg-rose-light text-[#8A5A53] border border-rose/30",
    taupe: "bg-cream text-taupe-dark border border-taupe/40",
    primary: "bg-taupe-dark text-white",
    cream: "bg-white text-charcoal border border-border shadow-xs",
    outline: "bg-transparent text-charcoal border border-border",
  };

  return (
    <span
      className={`${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${className}`}
      {...props}
    >
      {children}
    </span>
  );
}

export default Badge;
