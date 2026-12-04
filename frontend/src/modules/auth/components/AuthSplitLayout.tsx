import React from "react";
import Link from "next/link";
import { BrandLogo } from "@/shared/components/common/BrandLogo/BrandLogo";
import { Badge } from "@/shared/components/common/Badges/Badge";
import {
  ArrowRightIcon,
  CottonIcon,
  GiftBoxIcon,
  SparklesIcon,
} from "@/shared/components/icons/Icons";

interface AuthSplitLayoutProps {
  children: React.ReactNode;
  badgeText?: string;
  title: string;
  subtitle: string;
  /** Visual panel quote shown over the left brand image */
  visualTitle?: string;
  visualSubtitle?: string;
  /** Whether to show standalone header (used in /(auth) group without Navbar) */
  showTopBar?: boolean;
  /** Optional custom image path; defaults to the generated DAFA brand visual */
  imageUrl?: string;
}

export function AuthSplitLayout({
  children,
  badgeText,
  title,
  subtitle,
  visualTitle = "دفء يليق بأولى لحظات الأمومة",
  visualSubtitle = "بوكسات مصممة بعناية بخامات قطن 100% طبيعي وتغليف فاخر جاهز للإهداء في كل مناسبة.",
  showTopBar = true,
  imageUrl = "/images/auth-dafa-visual.jpg",
}: AuthSplitLayoutProps) {
  return (
    <div
      className={`w-full bg-cream ${
        showTopBar ? "min-h-screen flex flex-col" : "py-8 md:py-14"
      }`}
    >
      {/* Standalone Top Header (only when rendered outside (root) Navbar) */}
      {showTopBar && (
        <header className="w-full border-b border-border/80 bg-cream/95 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 xl:px-20 h-18 py-3 flex items-center justify-between">
            <Link href="/" className="inline-flex items-center">
              <BrandLogo size="md" />
            </Link>

            <Link
              href="/"
              className="inline-flex items-center gap-2 text-small font-semibold text-taupe-dark hover:text-charcoal transition-colors px-4 py-2 rounded-full bg-white border border-border shadow-xs"
            >
              <ArrowRightIcon size={16} />
              <span>العودة للمتجر</span>
            </Link>
          </div>
        </header>
      )}

      {/* Main Split Container: Right = Form (RTL first), Left = Brand Image (RTL second) */}
      <div
        className={`flex-1 flex items-center justify-center ${
          showTopBar ? "py-8 md:py-12" : ""
        }`}
      >
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 xl:px-20">
          <div className="bg-white rounded-3xl border border-border shadow-card overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[640px]">
            {/* RIGHT COLUMN (First in RTL): Form Side */}
            <div className="lg:col-span-6 p-6 sm:p-10 lg:p-12 xl:p-14 flex flex-col justify-center text-right bg-white">
              <div className="w-full max-w-md mx-auto">
                {/* Optional Tag Badge */}
                {badgeText && (
                  <div className="mb-3">
                    <Badge variant="sage" size="sm" className="gap-1.5">
                      <SparklesIcon size={13} className="text-sage-dark" />
                      <span>{badgeText}</span>
                    </Badge>
                  </div>
                )}

                {/* Form Title & Subtitle */}
                <div className="mb-7">
                  <h1 className="text-h2 sm:text-h1 font-extrabold text-charcoal tracking-tight mb-2">
                    {title}
                  </h1>
                  <p className="text-small sm:text-body text-text-muted leading-relaxed">
                    {subtitle}
                  </p>
                </div>

                {/* Form Content */}
                {children}
              </div>
            </div>

            {/* LEFT COLUMN (Second in RTL): Generated Brand Visual Side */}
            <div className="lg:col-span-6 relative bg-rose-light/40 border-t lg:border-t-0 lg:border-r border-border flex flex-col justify-between min-h-[340px] lg:min-h-full overflow-hidden group">
              {/* Brand Photography */}
              <img
                src={imageUrl}
                alt="هوية دفا DAFA للعناية بالأم والطفل"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />

              {/* Subtle warm gradient overlay for text contrast */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#3E2F29]/90 via-[#3E2F29]/25 to-[#3E2F29]/10" />

              {/* Top Floating Brand Mark */}
              <div className="relative z-10 p-6 sm:p-8 flex items-center justify-between">
                <div className="bg-cream/95 backdrop-blur-md px-4 py-2 rounded-full border border-border shadow-soft inline-flex items-center">
                  <BrandLogo size="sm" />
                </div>

                <span className="bg-white/90 backdrop-blur-sm text-taupe-dark text-caption font-bold px-3.5 py-1.5 rounded-full border border-border/80 shadow-xs">
                  قطن 100% طبيعي 🌿
                </span>
              </div>

              {/* Bottom Editorial Story & Trust Chips */}
              <div className="relative z-10 p-6 sm:p-8 lg:p-10 text-right text-white mt-auto">
                <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-5 sm:p-6 shadow-floating">
                  <h2 className="text-h3 sm:text-h2 font-bold text-white mb-2 leading-snug">
                    {visualTitle}
                  </h2>
                  <p className="text-small text-cream/90 leading-relaxed mb-4">
                    {visualSubtitle}
                  </p>

                  <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-white/15 text-caption font-medium text-cream">
                    <span className="inline-flex items-center gap-1.5 bg-white/15 px-3 py-1 rounded-full">
                      <CottonIcon size={14} className="text-sage-light" />
                      خامات طبية ناعمة
                    </span>
                    <span className="inline-flex items-center gap-1.5 bg-white/15 px-3 py-1 rounded-full">
                      <GiftBoxIcon size={14} className="text-rose-light" />
                      كارت إهداء مجاني
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AuthSplitLayout;
