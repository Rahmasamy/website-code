import React from "react";
import { SectionHeader } from "@/shared/components/common/Cards/SectionHeader";
import { ChevronLeftIcon } from "@/shared/components/icons/Icons";

interface OccasionItem {
  id: string;
  title: string;
  subtitle: string;
  tag: string;
  accent: "sage" | "rose" | "cream";
  bgClass: string;
  borderClass: string;
  itemCount: string;
  imageUrl: string;
}

const occasionsData: OccasionItem[] = [
  {
    id: "newborn",
    title: "هدية مولود جديد",
    subtitle: "أطقم ملابس قطنية، قبعات، وألعاب شخشيخة خشبية آمنة للرضيع",
    tag: "الأكثر طلباً",
    accent: "sage",
    bgClass: "bg-white hover:bg-cream/40",
    borderClass: "border-border hover:border-sage",
    itemCount: "12 بوكس متوفر",
    imageUrl: "/images/hero-box.jpg",
  },
  {
    id: "postpartum",
    title: "بوكس نفاس واستقبال",
    subtitle: "تجهيزات استقبال المشفى والزيارات الأولى للطفل والضيوف",
    tag: "فاخر ومتكامل",
    accent: "rose",
    bgClass: "bg-white hover:bg-cream/40",
    borderClass: "border-border hover:border-rose",
    itemCount: "8 بوكسات متوفرة",
    imageUrl: "/images/stacked-boxes-lifestyle.jpg",
  },
  {
    id: "new-mom",
    title: "بوكسات الأم الجديدة",
    subtitle: "عناية وتدليل للأم بعد الولادة، منتجات استرخاء وراحة تامة",
    tag: "تقدير وتدليل",
    accent: "cream",
    bgClass: "bg-white hover:bg-cream/40",
    borderClass: "border-border hover:border-taupe",
    itemCount: "6 بوكسات متوفرة",
    imageUrl: "/images/mom-pamper-box.jpg",
  },
  {
    id: "everyday",
    title: "مناسبات يومية ولطيفة",
    subtitle: "هدايا شهرية ومناسبات لطيفة للاحتفال بأولى خطوات وضحكات البيبي",
    tag: "هدايا سريعة",
    accent: "sage",
    bgClass: "bg-white hover:bg-cream/40",
    borderClass: "border-border hover:border-sage",
    itemCount: "10 بوكسات متوفرة",
    imageUrl: "/images/baby-essentials-flatlay.jpg",
  },
];

export function OccasionsSection() {
  return (
    <section id="occasions" className="py-16 md:py-24 bg-cream/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 xl:px-20">
        {/* Section Header */}
        <SectionHeader
          tag="المجموعات المناسبة"
          tagVariant="taupe"
          title="تسوقي حسب المناسبة"
          subtitle="صممنا لكِ مجموعات متناسقة تلبي احتياجاتك وتقدم أجمل انطباع يدوم في كل مناسبة مميزة"
          className="mb-12"
        />

        {/* 4 Occasion Cards Grid with real photography */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {occasionsData.map((occasion) => (
            <div
              key={occasion.id}
              className={`group relative rounded-2xl border ${occasion.borderClass} ${occasion.bgClass} p-4 flex flex-col justify-between transition-all duration-300 hover:shadow-card hover:-translate-y-1 cursor-pointer`}
            >
              {/* Image Preview Thumbnail */}
              <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden mb-4 border border-border">
                <img
                  src={occasion.imageUrl}
                  alt={occasion.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-2.5 right-2.5 z-10">
                  <span className="text-caption font-semibold px-2.5 py-1 rounded-full bg-white/95 text-charcoal border border-border/80 shadow-xs backdrop-blur-sm">
                    {occasion.tag}
                  </span>
                </div>
              </div>

              {/* Title & Description */}
              <div className="flex flex-col mb-4">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="text-h3 font-bold text-charcoal group-hover:text-taupe-dark transition-colors">
                    {occasion.title}
                  </h3>
                  <span className="text-caption text-text-muted">
                    {occasion.itemCount}
                  </span>
                </div>
                <p className="text-small text-text-muted leading-relaxed line-clamp-2">
                  {occasion.subtitle}
                </p>
              </div>

              {/* Card Action Link */}
              <a
                href="/shop"
                className="pt-3 border-t border-border flex items-center justify-between text-taupe-dark font-semibold text-small mt-auto"
              >
                <span>تصفحي المجموعة</span>
                <span className="w-7 h-7 rounded-full bg-cream flex items-center justify-center text-taupe-dark shadow-xs group-hover:-translate-x-1 transition-transform">
                  <ChevronLeftIcon size={16} />
                </span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default OccasionsSection;
