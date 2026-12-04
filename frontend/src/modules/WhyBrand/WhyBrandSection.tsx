import React from "react";
import { SectionHeader } from "@/shared/components/common/Cards/SectionHeader";
import {
  CottonIcon,
  GiftBoxIcon,
  MotherCareIcon,
  DeliveryTruckIcon,
} from "@/shared/components/icons/Icons";

interface FeatureCardItem {
  id: string;
  icon: React.ReactNode;
  iconBg: string;
  iconColor: string;
  title: string;
  description: string;
}

const features: FeatureCardItem[] = [
  {
    id: "cotton",
    icon: <CottonIcon size={28} />,
    iconBg: "bg-sage-light",
    iconColor: "text-sage-dark",
    title: "خامات قطن 100% طبيعي",
    description:
      "أقمشة ناعمة وصديقة لبشرة البيبي الرقيقة، خالية تماماً من البوليستر والمواد الكيميائية لحماية بشرة المواليد.",
  },
  {
    id: "luxury-packaging",
    icon: <GiftBoxIcon size={28} />,
    iconBg: "bg-rose-light",
    iconColor: "text-[#8A5A53]",
    title: "تغليف فاخر جاهز للإهداء",
    description:
      "علب أنيقة بشريط ستان راقٍ، مع كارت إهداء مطبوع باسمك واسم المستلم، يصل مغلفاً ومستعداً لصنع ذكرى لا تُنسى.",
  },
  {
    id: "curated-care",
    icon: <MotherCareIcon size={28} />,
    iconBg: "bg-[#EFE8E1]",
    iconColor: "text-taupe-dark",
    title: "عناية مدروسة للأم والطفل",
    description:
      "كل قطعة في البوكس تم اختيارها بعناية من واقع تجارب أمهات حقيقيات لتلبي الاحتياج الفعلي للأسابيع الأولى بعد الولادة.",
  },
  {
    id: "fast-delivery",
    icon: <DeliveryTruckIcon size={28} />,
    iconBg: "bg-sage-light/60",
    iconColor: "text-sage-dark",
    title: "توصيل سريع وموثوق",
    description:
      "شحن سريع لجميع محافظات مصر حتى باب البيت، أو مباشرة إلى المهدى إليها مع خيارات دفع مريحة وتتبع مستمر للطلب.",
  },
];

export function WhyBrandSection() {
  return (
    <section id="why-dafa" className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 xl:px-20">
        {/* Section Header */}
        <SectionHeader
          tag="سر التميز"
          tagVariant="sage"
          title="ليه تختارين دفا؟"
          subtitle="لأننا نؤمن أن لحظات البدايات تستحق أرق لمسة وأجمل احتفاء يليق بكِ وبطفلك"
          className="mb-14"
        />

        {/* 4 Feature Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => (
            <div
              key={feature.id}
              className="group bg-white rounded-2xl border border-border p-6 sm:p-7 flex flex-col items-center text-center transition-all duration-300 hover:shadow-card hover:-translate-y-1"
            >
              {/* Rounded Circular Icon Emblem */}
              <div
                className={`w-16 h-16 rounded-full ${feature.iconBg} ${feature.iconColor} flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110 shadow-xs`}
              >
                {feature.icon}
              </div>

              {/* Title */}
              <h3 className="text-h3 font-bold text-charcoal mb-3 group-hover:text-taupe-dark transition-colors">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-small text-text-muted leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyBrandSection;
