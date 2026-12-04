import React from "react";
import { Badge, BadgeProps } from "../Badges/Badge";

interface SectionHeaderProps {
  tag?: string;
  tagVariant?: BadgeProps["variant"];
  title: string;
  subtitle?: string;
  centered?: boolean;
  className?: string;
}

export function SectionHeader({
  tag,
  tagVariant = "sage",
  title,
  subtitle,
  centered = true,
  className = "",
}: SectionHeaderProps) {
  return (
    <div
      className={`flex flex-col gap-3 ${
        centered ? "items-center text-center" : "items-start text-right"
      } ${className}`}
    >
      {tag && (
        <Badge variant={tagVariant} size="md">
          {tag}
        </Badge>
      )}
      <h2 className="text-h2 md:text-h1 font-bold text-charcoal tracking-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="text-body text-text-muted max-w-2xl font-normal leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}

export default SectionHeader;
