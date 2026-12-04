import React from "react";
import { SectionHeader } from "@/shared/components/common/Cards/SectionHeader";

interface StepItem {
  number: number;
  title: string;
  description: string;
  highlight: string;
}

const orderSteps: StepItem[] = [
  {
    number: 1,
    title: "اختاري البوكس",
    description: "تصفحي مجموعاتنا المختارة بعناية أو صممي بوكسك بنفسك باختيار كل قطعة بمفردها.",
    highlight: "خيارات جاهزة أو مخصصة بالكامل",
  },
  {
    number: 2,
    title: "أضيفي كارت ورسالتك",
    description: "اكتبي رسالة إهداء شخصية نكتبها لكِ بخط يد أنيق على كارت فاخر مجاناً مع كل طلب.",
    highlight: "كارت إهداء مجاني مع كل بوكس",
  },
  {
    number: 3,
    title: "استلمي براحة بال",
    description: "نوصل البوكس مغلفاً وجاهزاً للإهداء إما لعنوانك أو مباشرة لمن تحبين مع تتبع كامل.",
    highlight: "دفع آمن عند الاستلام أو أونلاين",
  },
];

export function HowToOrderSection() {
  return (
    <section id="how-to-order" className="py-16 md:py-24 bg-cream/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 xl:px-20">
        {/* Section Header */}
        <SectionHeader
          tag="خطوات ميسرة"
          tagVariant="taupe"
          title="إزاي بتطلبي من دفا؟"
          subtitle="تجربة طلب سلسة ومريحة في 3 خطوات بسيطة لتوصل هديتك بأرقى شكل"
          className="mb-14"
        />

        {/* 3 Step Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connector Line for Desktop */}
          <div className="hidden md:block absolute top-1/3 left-16 right-16 h-0.5 border-t-2 border-dashed border-border -z-0" />

          {orderSteps.map((step) => (
            <div
              key={step.number}
              className="relative z-10 bg-white rounded-2xl border border-border p-7 flex flex-col items-center text-center shadow-soft hover:shadow-card transition-all duration-300 hover:-translate-y-1"
            >
              {/* Step Number Badge */}
              <div className="w-14 h-14 rounded-full bg-taupe-dark text-white text-h3 font-bold flex items-center justify-center mb-6 shadow-md border-4 border-cream">
                {step.number}
              </div>

              {/* Title */}
              <h3 className="text-h3 font-bold text-charcoal mb-3">
                {step.title}
              </h3>

              {/* Description */}
              <p className="text-small text-text-muted leading-relaxed mb-4">
                {step.description}
              </p>

              {/* Highlight Pill */}
              <div className="mt-auto pt-3 border-t border-border/80 w-full">
                <span className="text-caption font-semibold text-taupe-dark bg-rose-light/60 px-3 py-1 rounded-full inline-block">
                  {step.highlight}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HowToOrderSection;
