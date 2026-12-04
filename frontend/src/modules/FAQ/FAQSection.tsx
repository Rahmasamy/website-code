"use client";

import React, { useState } from "react";
import { SectionHeader } from "@/shared/components/common/Cards/SectionHeader";
import { ChevronDownIcon } from "@/shared/components/icons/Icons";

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

const faqData: FAQItem[] = [
  {
    id: "faq-1",
    question: "إيه محتويات البوكس وكيف أختار المقاس المناسب؟",
    answer:
      "تختلف محتويات كل بوكس حسب الفئة، وجميع البوكسات تضم قائمة مفصلة بكل قطعة داخلها. بالنسبة لمقاسات المواليد، نوفر مقاس (0 - 3 أشهر) المناسب للأسابيع الأولى، أو (3 - 6 أشهر) للهدايا المستقبلية، وجميعها بمقاسات قياسية مريحة للطفل.",
  },
  {
    id: "faq-2",
    question: "هل يمكنني تصميم بوكس خاص واختيار المنتجات بنفسي؟",
    answer:
      "نعم بكل تأكيد! يمكنك الضغط على 'صممي بوكسك بنفسك' واختيار القطع المفضلة لديكِ قطعة بقطعة، وتحديد نوع الصندوق (كرتون فاخر أو خشب محفور)، وسنقوم بتنسيقها وتغليفها بأعلى مستويات الأناقة.",
  },
  {
    id: "faq-3",
    question: "إزاي أرسل البوكس كهدية مباشرة للمستلم؟",
    answer:
      "عند إتمام الطلب، اختاري 'إرسال كهدية' وأدخلي عنوان ورقم هاتف الشخص المهدى إليه، وسنقوم بكتابة كارت الإهداء باسمك وتسليم الهدية له مغلفة بدون إرفاق أي فواتير أسعار.",
  },
  {
    id: "faq-4",
    question: "كم يستغرق الشحن والتوصيل وما هي المحافظات المتاحة؟",
    answer:
      "نقوم بالتوصيل لجميع محافظات مصر! يستغرق الشحن داخل القاهرة والجيزة من 24 إلى 48 ساعة فقط، ولباقي المحافظات من يومين إلى 4 أيام عمل. كما يتوفر خيار الشحن السريع في نفس اليوم للطلبات العاجلة داخل القاهرة.",
  },
  {
    id: "faq-5",
    question: "هل كارت الإهداء والتغليف الفاخر مجاني مع كل طلب؟",
    answer:
      "نعم! التغليف الفاخر بشريط الستان الأنيق وكارت الإهداء المطبوع بخط يد احترافي هو خدمة مجانية تماماً مع كل بوكس، لأننا نعتبر اللمسة الشخصية هي سر الدفا.",
  },
  {
    id: "faq-6",
    question: "ما هي طرق الدفع المتاحة وسياسة الاستبدال؟",
    answer:
      "نوفر الدفع عند الاستلام (كاش أو محفظة إلكترونية)، بالإضافة إلى الدفع ببطاقات الائتمان ومحافظ فودافون كاش وإنستاباي. كما نتيح معاينة واستبدال المنتجات خلال 14 يوماً وفقاً للشروط والأحكام لضمان رضاكِ التام.",
  },
];

export function FAQSection() {
  const [openId, setOpenId] = useState<string | null>("faq-1");

  const toggleFAQ = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="py-16 md:py-24 bg-cream/70 border-t border-border">
      <div className="max-w-4xl mx-auto px-4 sm:px-8 lg:px-12">
        {/* Section Header */}
        <SectionHeader
          tag="إجابات واضحة"
          tagVariant="taupe"
          title="أسئلة شائعة"
          subtitle="كل ما تودين معرفته حول منتجات دفا، طريقة الطلب، الشحن، وسياسات الإهداء"
          className="mb-12"
        />

        {/* FAQ Accordion List */}
        <div className="space-y-3.5">
          {faqData.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-border overflow-hidden transition-all duration-200 shadow-xs hover:border-taupe"
              >
                <button
                  type="button"
                  onClick={() => toggleFAQ(item.id)}
                  className="w-full p-5 sm:p-6 text-right flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                >
                  <span className="text-body sm:text-h3 font-bold text-charcoal">
                    {item.question}
                  </span>
                  <span
                    className={`w-8 h-8 rounded-full bg-cream flex items-center justify-center text-taupe-dark flex-shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180 bg-rose-light text-taupe-dark" : ""
                    }`}
                  >
                    <ChevronDownIcon size={18} />
                  </span>
                </button>

                {isOpen && (
                  <div className="px-5 pb-6 sm:px-6 sm:pb-6 text-small text-text-muted leading-relaxed border-t border-border/40 pt-4 animate-in fade-in duration-200">
                    <p>{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default FAQSection;
