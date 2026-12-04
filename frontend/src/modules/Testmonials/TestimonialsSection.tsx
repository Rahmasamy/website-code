"use client";

import React, { useState } from "react";
import { SectionHeader } from "@/shared/components/common/Cards/SectionHeader";
import { StarIcon, ChevronLeftIcon, ChevronRightIcon } from "@/shared/components/icons/Icons";

interface TestimonialItem {
  id: string;
  author: string;
  city: string;
  boxName: string;
  quote: string;
  rating: number;
  date: string;
}

const testimonialsData: TestimonialItem[] = [
  {
    id: "test-1",
    author: "سارة أحمد",
    city: "القاهرة",
    boxName: "بوكس استقبال بلس",
    quote:
      "البوكس وصل في نفس اليوم، والتغليف حرفياً يجنن ويشرّف! خامة القطن ناعمة جداً على جلد ابني ومش بتسبب أي تحسس. تجربة ممتازة وأكيد هكررها مع كل مناسبة.",
    rating: 5,
    date: "منذ أسبوع",
  },
  {
    id: "test-2",
    author: "منى كمال",
    city: "الإسكندرية",
    boxName: "بوكس تدليل واسترخاء للأم",
    quote:
      "صديقتي أرسلت لي البوكس بعد ولادتي مباشرة، أحلى مفاجأة حسستني بالدفا والاهتمام! الروب خامته روعة والشمعة المعطرة ريحتها بتريح الأعصاب جداً.",
    rating: 5,
    date: "منذ أسبوعين",
  },
  {
    id: "test-3",
    author: "ياسمين الشريف",
    city: "الجيزة",
    boxName: "بوكس دفا الملكي",
    quote:
      "الصندوق الخشبي محفور بدقة والشريط الستان وكارت الإهداء مكتوب بخط راقي جداً. كل قطعة في البوكس قيمتها فيها وواضح الاهتمام بأدق التفاصيل.",
    rating: 5,
    date: "منذ 3 أسابيع",
  },
  {
    id: "test-4",
    author: "نورهان هشام",
    city: "طنطا",
    boxName: "بوكس بيسك للمواليد",
    quote:
      "طلبت البوكس وأنا في المستشفى ووصل تاني يوم الصبح مباشرة. الخامات قطن مصري أصيل وتفصيل القطع مريح جداً للبيبي. شكراً دفا على الذوق والسرعة!",
    rating: 5,
    date: "منذ شهر",
  },
];

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonialsData.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === testimonialsData.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="testimonials" className="py-16 md:py-24 bg-cream/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 xl:px-20">
        {/* Section Header */}
        <SectionHeader
          tag="تجارب حقيقية"
          tagVariant="sage"
          title="آراء عميلاتنا"
          subtitle="أكثر من 10,000 أم ومولود شاركناهم فرحة البدايات وتركنا في بيوتهم لمسة دفا"
          className="mb-12"
        />

        {/* Testimonials Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {testimonialsData.slice(0, 3).map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl border border-border p-6 flex flex-col justify-between shadow-soft hover:shadow-card transition-all duration-300 hover:-translate-y-1"
            >
              <div>
                {/* 5 Stars Rating */}
                <div className="flex items-center gap-1 text-taupe mb-4">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <StarIcon key={i} size={16} filled={i < item.rating} />
                  ))}
                  <span className="text-caption font-semibold text-text-muted mr-1">
                    شراء مؤكد ✓
                  </span>
                </div>

                {/* Review Quote */}
                <p className="text-body text-charcoal leading-relaxed mb-6 font-normal">
                  "{item.quote}"
                </p>
              </div>

              {/* Author & City Footer */}
              <div className="pt-4 border-t border-border flex items-center justify-between">
                <div>
                  <h4 className="text-small font-bold text-charcoal">
                    {item.author}
                  </h4>
                  <span className="text-caption text-text-muted">
                    {item.city} • اشترت {item.boxName}
                  </span>
                </div>
                <span className="text-caption text-text-muted/60">{item.date}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Stat Bar */}
        <div className="bg-white/80 rounded-2xl border border-border p-6 max-w-2xl mx-auto flex flex-wrap items-center justify-around gap-6 text-center">
          <div>
            <span className="block text-h2 font-bold text-taupe-dark">4.9 / 5</span>
            <span className="text-caption text-text-muted">متوسط تقييم العميلات</span>
          </div>
          <div className="h-10 w-px bg-border hidden sm:block" />
          <div>
            <span className="block text-h2 font-bold text-taupe-dark">+10,000</span>
            <span className="text-caption text-text-muted">بوكس تم تسليمه بحب</span>
          </div>
          <div className="h-10 w-px bg-border hidden sm:block" />
          <div>
            <span className="block text-h2 font-bold text-taupe-dark">100%</span>
            <span className="text-caption text-text-muted">خامات قطنية طبيعية</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default TestimonialsSection;
