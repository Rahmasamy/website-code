import React from "react";

interface BrandLogoProps {
  variant?: "dark" | "light" | "default";
  size?: "sm" | "md" | "lg";
  showText?: boolean;
  className?: string;
}

export function BrandLogo({
  variant = "default",
  size = "md",
  showText = true,
  className = "",
}: BrandLogoProps) {
  // Dimensions based on size
  const iconSizes = {
    sm: { width: 28, height: 28 },
    md: { width: 38, height: 38 },
    lg: { width: 52, height: 52 },
  };

  const isLight = variant === "light";
  const archOuterColor = isLight ? "#FFFFFF" : "#6F574C";
  const archInnerColor = isLight ? "#F3E6E3" : "#D9B6B1";
  const textColor = isLight ? "text-white" : "text-taupe-dark";

  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      {/* Brand Arch Symbol */}
      <svg
        width={iconSizes[size].width}
        height={iconSizes[size].height}
        viewBox="0 0 60 60"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="flex-shrink-0 transition-transform duration-300 hover:scale-105"
      >
        {/* Outer Arch */}
        <path
          d="M12 48V28C12 18.0589 20.0589 10 30 10C39.9411 10 48 18.0589 48 28V48"
          stroke={archOuterColor}
          strokeWidth="5"
          strokeLinecap="round"
        />
        {/* Inner Arch */}
        <path
          d="M21 48V29C21 24.0294 25.0294 20 30 20C34.9706 20 39 24.0294 39 29V48"
          stroke={archInnerColor}
          strokeWidth="4"
          strokeLinecap="round"
        />
        {/* Center Baby / Seed Dot */}
        <circle cx="30" cy="33" r="3" fill={archOuterColor} />
      </svg>

      {/* Typography: دفا DAFA */}
      {showText && (
        <div className="flex flex-col items-start leading-none text-right">
          <span
            className={`font-bold tracking-tight font-arabic ${textColor} ${
              size === "sm" ? "text-lg" : size === "lg" ? "text-3xl" : "text-2xl"
            }`}
          >
            دفا
          </span>
          <span
            className={`font-semibold tracking-[0.25em] font-sans ${
              isLight ? "text-rose-light/80" : "text-taupe"
            } ${size === "sm" ? "text-[9px]" : size === "lg" ? "text-xs" : "text-[10px]"}`}
          >
            DAFA
          </span>
        </div>
      )}
    </div>
  );
}

export default BrandLogo;
