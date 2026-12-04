"use client";

import React, { useState } from "react";
import { SectionHeader } from "@/shared/components/common/Cards/SectionHeader";
import { ProductCard } from "@/shared/components/common/Cards/ProductCard";
import { Button } from "@/shared/components/common/Buttons/Button";

const categories = [
  { id: "all", label: "جميع البوكسات" },
  { id: "newborn", label: "بوكسات المواليد" },
  { id: "mom", label: "للأم الجديدة" },
  { id: "luxury", label: "المجموعات الفاخرة" },
];

const productsData = [
  {
    id: "box-basic",
    category: "newborn",
    title: "بوكس بيسك للمواليد",
    subtitle: "أساسيات يومية ناعمة للأسبوع الأول: سالوبيت قطن بيور، بطانية مهد، قبعة، وبافتة قطنية مطرزة مع شخشيخة خشبية.",
    price: "799",
    originalPrice: "950",
    tag: "بوكس أساسي",
    tagVariant: "sage" as const,
    accentColor: "sage" as const,
    rating: 5,
    imageUrl: "/images/baby-essentials-flatlay.jpg",
  },
  {
    id: "box-welcome-plus",
    category: "newborn",
    title: "استقبال بلس الفاخر",
    subtitle: "طقم استقبال كامل للزيارات والمشفى: أفرول ناعم، كوفرتة فاخرة برباط ستان، حذاء ناعم وكارت إهداء شخصي مجاني.",
    price: "999",
    originalPrice: "1,200",
    tag: "الأكثر طلباً",
    tagVariant: "rose" as const,
    accentColor: "rose" as const,
    rating: 5,
    imageUrl: "/images/hero-box.jpg",
  },
  {
    id: "box-pamper-mom",
    category: "mom",
    title: "تدليل واسترخاء الأم",
    subtitle: "عناية متكاملة لراحة الأم بعد الولادة: مناشف قطنية فائقة النعومة، منتجات عناية طبيعية، وأعشاب استرخاء دافئة.",
    price: "1,299",
    originalPrice: "1,550",
    tag: "للأم الجديدة",
    tagVariant: "taupe" as const,
    accentColor: "cream" as const,
    rating: 5,
    imageUrl: "/images/mom-pamper-box.jpg",
  },
  {
    id: "box-royal-dafa",
    category: "luxury",
    title: "بوكس دفا الملكي",
    subtitle: "المجموعة الملكية الشاملة للأم والمولود في صندوق خشبي فاخر محفور مع تغليف إهداء راقٍ وشريط ستان ملكي.",
    price: "1,499",
    originalPrice: "1,850",
    tag: "الأكثر تميزاً",
    tagVariant: "rose" as const,
    accentColor: "rose" as const,
    rating: 5,
    imageUrl: "/images/stacked-boxes-lifestyle.jpg",
  },
];

export function SpecialBoxesSection() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredProducts =
    activeCategory === "all"
      ? productsData
      : productsData.filter((p) => p.category === activeCategory);

  return (
    <section id="special-boxes" className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 xl:px-20">
        {/* Section Header */}
        <SectionHeader
          tag="المختارات الحصرية"
          tagVariant="rose"
          title="بوكسات مختارة"
          subtitle="الأكثر طلباً وتقييماً — صُنعت بأجود خامات القطن الطبيعي ولمسات دفا الدافئة"
          className="mb-8"
        />

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`h-10 px-5 rounded-full text-small font-medium transition-all duration-200 cursor-pointer ${
                activeCategory === cat.id
                  ? "bg-taupe-dark text-white shadow-soft"
                  : "bg-white text-charcoal border border-border hover:border-taupe hover:bg-cream"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Products Grid with real photography */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              {...product}
              onSelect={() => alert(`تم اختيار ${product.title}`)}
            />
          ))}
        </div>

        {/* View All CTA */}
        <div className="text-center mt-12">
          <Button variant="outline" size="lg" className="border-taupe text-taupe-dark">
            تصفحي جميع بوكسات دفا (+25 بوكس متوفر)
          </Button>
        </div>
      </div>
    </section>
  );
}

export default SpecialBoxesSection;
