import React from "react";
import { Badge } from "@/shared/components/common/Badges/Badge";
import { Button } from "@/shared/components/common/Buttons/Button";
import {
  CottonIcon,
  DeliveryTruckIcon,
  GiftBoxIcon,
  SparklesIcon,
} from "@/shared/components/icons/Icons";

export function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden pt-8 pb-16 md:pt-16 md:pb-24">
      {/* Subtle organic background glow accents */}
      <div className="absolute top-1/4 -right-24 w-96 h-96 bg-rose-light/50 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 -left-24 w-96 h-96 bg-sage-light/60 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 xl:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Right Column: Hero Typography & CTAs (Arabic RTL first) */}
          <div className="lg:col-span-7 flex flex-col items-start text-right">
            {/* Tag Badge */}
            <div className="mb-4">
              <Badge variant="sage" size="md" className="gap-1.5 shadow-xs">
                <SparklesIcon size={14} className="text-sage-dark" />
                <span>بوكس استقبال أو هدية مميزة</span>
              </Badge>
            </div>

            {/* Main Headline */}
            <h1 className="text-[32px] sm:text-4xl md:text-5xl lg:text-[46px] xl:text-display font-extrabold text-charcoal leading-[1.2] tracking-tight mb-5">
              كل اللي محتاجاه الأم والبيبي...{" "}
              <span className="text-taupe-dark relative inline-block">
                في بوكس واحد
                <svg
                  className="absolute -bottom-2 right-0 w-full text-rose/70 h-2.5"
                  viewBox="0 0 200 12"
                  fill="none"
                >
                  <path
                    d="M3 9C50 3 150 3 197 9"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            {/* Subheading / Description */}
            <p className="text-body md:text-lg text-text-muted max-w-xl font-normal leading-relaxed mb-8">
              بوكسات مصممة بعناية فائقة لأول أسابيع البيبي وأول أيام الأم بعد الولادة، بخامات قطن 100% طبيعي، وتغليف راقٍ متكامل وجاهز للإهداء مباشرة.
            </p>

            {/* CTAs Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto mb-10">
              <a href="#special-boxes" className="w-full sm:w-auto">
                <Button variant="primary" size="lg" fullWidth className="text-body md:text-lg">
                  اكتشفي البوكسات
                </Button>
              </a>
              <a href="#custom-message" className="w-full sm:w-auto">
                <Button variant="outline" size="lg" fullWidth className="text-body md:text-lg">
                  صممي بوكسك بنفسك
                </Button>
              </a>
            </div>

            {/* Trust Highlights Micro-bar */}
            <div className="pt-6 border-t border-border/80 w-full grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="flex items-center gap-2.5 text-small font-medium text-charcoal">
                <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-taupe-dark shadow-xs flex-shrink-0">
                  <DeliveryTruckIcon size={16} />
                </div>
                <span>شحن سريع لجميع المحافظات</span>
              </div>

              <div className="flex items-center gap-2.5 text-small font-medium text-charcoal">
                <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-sage-dark shadow-xs flex-shrink-0">
                  <CottonIcon size={16} />
                </div>
                <span>خامات قطن 100% طبيعي</span>
              </div>

              <div className="flex items-center gap-2.5 text-small font-medium text-charcoal">
                <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-rose shadow-xs flex-shrink-0">
                  <GiftBoxIcon size={16} />
                </div>
                <span>تغليف فاخر مع كارت إهداء</span>
              </div>
            </div>
          </div>

          {/* Left Column: Real Photography Box Card Showcase */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-md">
              {/* Decorative Frame with dashed border matching the design mockup */}
              <div className="relative rounded-3xl bg-white/70 backdrop-blur-sm p-3 sm:p-5 border-2 border-dashed border-rose/60 shadow-floating">
                {/* Inner showcase card with real product photograph */}
                <div className="relative rounded-2xl overflow-hidden aspect-square border border-rose/30 shadow-card group">
                  <img
                    src="/images/hero-box.jpg"
                    alt="بوكس دفا المتكامل للأم والمولود"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  {/* Gradient overlay for readability */}
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent flex flex-col justify-end p-6 text-right text-white">
                    <span className="text-caption font-bold text-rose-light mb-1">
                      المجموعة الأكثر طلباً
                    </span>
                    <h3 className="text-h3 font-bold mb-1">
                      بوكس دفا المتكامل
                    </h3>
                    <div className="flex items-center justify-between mt-2">
                      <p className="text-small text-white/90">
                        أفرول قطن بيور • سالوبيت • كوفرتة وكارت
                      </p>
                      <div className="bg-white/95 text-taupe-dark px-3 py-1 rounded-full font-bold text-small shadow-xs">
                        999 ج.م
                      </div>
                    </div>
                  </div>

                  {/* Floating top badge */}
                  <div className="absolute top-4 right-4 z-10">
                    <Badge variant="rose" size="sm" className="shadow-soft bg-white/95 backdrop-blur-sm">
                      الأكثر طلباً للولادة ⭐
                    </Badge>
                  </div>
                </div>

                {/* Floating Micro-Card 1: 100% Cotton tag */}
                <div className="absolute -bottom-4 right-6 bg-white rounded-full px-4 py-2 border border-border shadow-soft flex items-center gap-2 z-10">
                  <CottonIcon size={16} className="text-sage-dark" />
                  <span className="text-small font-semibold text-charcoal">
                    قطن 100% معتمد طبياً
                  </span>
                </div>

                {/* Floating Micro-Card 2: Free Gift Card */}
                <div className="absolute -top-3 left-6 bg-white rounded-full px-4 py-1.5 border border-border shadow-soft flex items-center gap-1.5 z-10">
                  <span className="text-xs">💌</span>
                  <span className="text-caption font-semibold text-taupe-dark">
                    كارت إهداء مجاني
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
