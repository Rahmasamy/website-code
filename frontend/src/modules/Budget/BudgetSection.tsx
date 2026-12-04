"use client";

import React, { useState } from "react";
import { SectionHeader } from "@/shared/components/common/Cards/SectionHeader";
import { Button } from "@/shared/components/common/Buttons/Button";

interface BudgetTier {
  id: string;
  range: string;
  label: string;
  description: string;
  boxesCount: number;
  highlightedItem: string;
}

const budgetTiers: BudgetTier[] = [
  {
    id: "tier-1",
    range: "حتى 500 ج.م",
    label: "هدايا رقيقة",
    description: "قطع قطنية لطيفة وإكسسوارات مواليد عالية الجودة بأسعار مناسبة",
    boxesCount: 5,
    highlightedItem: "بوكس اللمسة الأولى (أفرول + قبعة + كارت)",
  },
  {
    id: "tier-2",
    range: "500 - 1,000 ج.م",
    label: "الأكثر طلباً",
    description: "البوكسات الأساسية المفضلة لزيارات التهنئة والهدايا الرسمية",
    boxesCount: 9,
    highlightedItem: "بوكس بيسك واستقبال متكامل",
  },
  {
    id: "tier-3",
    range: "1,000 - 1,500 ج.م",
    label: "باقات متكاملة",
    description: "تشكيلات غنية تحتوي على ملابس، أغطية، ولوازم راحة الأم",
    boxesCount: 8,
    highlightedItem: "بوكس استقبال بلس + منتجات عناية",
  },
  {
    id: "tier-4",
    range: "1,500 - 2,000 ج.م",
    label: "أطقم فاخرة",
    description: "بوكسات المناسبات الكبرى والسبوع بتفاصيل راقية وتطريز خاص",
    boxesCount: 6,
    highlightedItem: "طقم الاستقبال الملكي المطرز",
  },
  {
    id: "tier-5",
    range: "+2,000 ج.م",
    label: "المجموعات الملكية",
    description: "صناديق خشبية تذكارية فاخرة تضم أطقم متكاملة للأم والمولود",
    boxesCount: 4,
    highlightedItem: "صندوق دفا التذكاري المحفور بالاسم",
  },
];

export function BudgetSection() {
  const [selectedTier, setSelectedTier] = useState<string>("tier-2");

  const currentTier = budgetTiers.find((t) => t.id === selectedTier) || budgetTiers[1];

  return (
    <section id="budget" className="py-16 md:py-20 bg-cream/70 border-y border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 xl:px-20">
        {/* Section Header */}
        <SectionHeader
          tag="خيارات مرنة"
          tagVariant="taupe"
          title="اختاري حسب ميزانيتك"
          subtitle="مهما كانت ميزانيتك، ستجدين هدية أنيقة ومصنوعة بأعلى معايير الجودة لتفرحي بها من تحبين"
          className="mb-10"
        />

        {/* Budget Selector Pills/Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 mb-8">
          {budgetTiers.map((tier) => {
            const isSelected = selectedTier === tier.id;
            return (
              <button
                key={tier.id}
                onClick={() => setSelectedTier(tier.id)}
                className={`flex flex-col items-center justify-center p-4 rounded-2xl border transition-all duration-200 text-center cursor-pointer ${
                  isSelected
                    ? "bg-taupe-dark text-white border-taupe-dark shadow-soft scale-105"
                    : "bg-white text-charcoal border-border hover:border-taupe hover:bg-cream/40"
                }`}
              >
                <span
                  className={`text-small font-semibold mb-1 ${
                    isSelected ? "text-rose-light" : "text-text-muted"
                  }`}
                >
                  {tier.label}
                </span>
                <span className="text-body sm:text-h3 font-bold">
                  {tier.range}
                </span>
                <span
                  className={`text-caption mt-1.5 ${
                    isSelected ? "text-white/80" : "text-text-muted/70"
                  }`}
                >
                  {tier.boxesCount} بوكسات
                </span>
              </button>
            );
          })}
        </div>

        {/* Dynamic Highlight Card for Selected Budget Tier */}
        <div className="bg-white rounded-2xl border border-border p-6 sm:p-8 shadow-soft max-w-3xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex flex-col text-right">
              <div className="inline-flex items-center gap-2 mb-2">
                <span className="text-small font-bold text-taupe-dark bg-rose-light px-3 py-1 rounded-full">
                  ميزانية: {currentTier.range}
                </span>
                <span className="text-small text-text-muted font-medium">
                  ({currentTier.label})
                </span>
              </div>
              <h3 className="text-h3 font-bold text-charcoal mb-2">
                {currentTier.highlightedItem}
              </h3>
              <p className="text-small text-text-muted leading-relaxed">
                {currentTier.description}
              </p>
            </div>

            <div className="flex-shrink-0 w-full sm:w-auto">
              <Button
                variant="primary"
                size="md"
                fullWidth
                className="whitespace-nowrap"
              >
                تصفح بوكسات هذه الفئة ({currentTier.boxesCount})
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default BudgetSection;
