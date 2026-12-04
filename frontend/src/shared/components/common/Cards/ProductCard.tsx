import React from "react";
import Link from "next/link";
import { Badge } from "../Badges/Badge";
import { StarIcon } from "../../icons/Icons";

export interface ProductCardProps {
  id: string | number;
  title: string;
  subtitle?: string;
  price: string | number;
  originalPrice?: string | number;
  tag?: string;
  tagVariant?: "sage" | "rose" | "taupe" | "cream" | "primary";
  rating?: number;
  imageUrl?: string;
  accentColor?: "sage" | "rose" | "cream";
  href?: string;
  onSelect?: () => void;
}

export function ProductCard({
  id,
  title,
  subtitle,
  price,
  originalPrice,
  tag = "بوكس أساسي",
  tagVariant = "sage",
  rating = 5,
  imageUrl,
  accentColor = "rose",
  href,
  onSelect,
}: ProductCardProps) {
  const boxUrl = href || `/shop/${id}`;

  const accentBgs = {
    sage: "bg-sage-light/60 border-sage/30",
    rose: "bg-rose-light/60 border-rose/30",
    cream: "bg-cream border-border",
  };

  return (
    <div className="group flex flex-col bg-white rounded-2xl border border-border p-4 transition-all duration-300 hover:shadow-card hover:-translate-y-1">
      {/* Product Image Preview Area */}
      <Link
        href={boxUrl}
        className={`relative w-full aspect-[4/3] rounded-xl overflow-hidden flex items-center justify-center border ${accentBgs[accentColor]} transition-colors duration-300 block`}
      >
        {/* Category / Highlight Tag Badge */}
        {tag && (
          <div className="absolute top-3 right-3 z-10 pointer-events-none">
            <Badge variant={tagVariant} size="sm">
              {tag}
            </Badge>
          </div>
        )}

        {/* Real Product Photography or Fallback */}
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex flex-col items-center justify-center text-center p-4">
            <div className="w-16 h-16 rounded-full bg-white/70 shadow-soft flex items-center justify-center mb-2 group-hover:scale-105 transition-transform duration-300">
              <svg
                className="w-8 h-8 text-taupe-dark"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <rect x="3" y="8" width="18" height="13" rx="2" />
                <path d="M12 8v13" />
                <path d="M3 12h18" />
                <path d="M12 8c-2-2-4-2.5-4-4.5A2.5 2.5 0 0 1 12 4.5a2.5 2.5 0 0 1 4-1c0 2-2 2.5-4 4.5z" />
              </svg>
            </div>
            <span className="text-caption text-text-muted font-medium">
              صورة البوكس (مكان مؤقت)
            </span>
            <span className="text-[11px] text-text-muted/80">
              قطن 100% طبيعي
            </span>
          </div>
        )}
      </Link>

      {/* Product Info */}
      <div className="flex flex-col flex-1 pt-4">
        {/* Rating stars */}
        <div className="flex items-center gap-1 mb-1.5 text-taupe">
          {Array.from({ length: 5 }).map((_, i) => (
            <StarIcon
              key={i}
              size={14}
              filled={i < rating}
              className={i < rating ? "text-taupe" : "text-border"}
            />
          ))}
          <span className="text-caption text-text-muted mr-1">(5.0)</span>
        </div>

        {/* Title */}
        <Link href={boxUrl}>
          <h3 className="text-h3 font-bold text-charcoal group-hover:text-taupe-dark transition-colors mb-1">
            {title}
          </h3>
        </Link>

        {/* Subtitle / Short Description */}
        {subtitle && (
          <p className="text-small text-text-muted line-clamp-2 leading-relaxed mb-4 flex-1">
            {subtitle}
          </p>
        )}

        {/* Price & Fixed Show Box Action Button */}
        <div className="flex items-center justify-between pt-3 border-t border-border mt-auto">
          <div className="flex flex-col">
            <div className="flex items-baseline gap-1">
              <span className="text-h3 font-bold text-charcoal">{price}</span>
              <span className="text-caption text-text-muted font-medium">ج.م</span>
            </div>
            {originalPrice && (
              <span className="text-caption text-text-muted/60 line-through">
                {originalPrice} ج.م
              </span>
            )}
          </div>

          <Link
            href={boxUrl}
            onClick={onSelect}
            className="inline-flex items-center justify-center h-9 px-4 rounded-full border border-taupe-dark text-taupe-dark text-small font-semibold bg-white transition-all duration-200 hover:bg-taupe-dark hover:text-white active:bg-[#5A453B] select-none cursor-pointer shadow-xs"
          >
            عرض البوكس
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
