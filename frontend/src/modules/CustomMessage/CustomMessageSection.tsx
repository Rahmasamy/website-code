"use client";

import React, { useState } from "react";
import { Badge } from "@/shared/components/common/Badges/Badge";
import { Button } from "@/shared/components/common/Buttons/Button";
import { FeatherPenIcon, SparklesIcon } from "@/shared/components/icons/Icons";

export function CustomMessageSection() {
  const [recipientName, setRecipientName] = useState("سارة");
  const [senderName, setSenderName] = useState("ياسمين");
  const [message, setMessage] = useState(
    "ألف مبروك وصول أحلى بيبي في الدنيا! يتربى في عزكم ودفاكم، ويجعله ربي من الصالحين والبارين 🤍"
  );
  const [cardDesign, setCardDesign] = useState<"cream" | "rose" | "sage">("cream");
  const [saved, setSaved] = useState(false);

  const cardBgs = {
    cream: "bg-[#FAF7F2] border-[#E2D8CC]",
    rose: "bg-[#FDF3F1] border-[#E8CFC9]",
    sage: "bg-[#F2F6F1] border-[#CAD5C7]",
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <section id="custom-message" className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 xl:px-20">
        <div className="bg-white rounded-3xl border border-border p-6 sm:p-10 lg:p-12 shadow-card overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Right: Message Customizer Form (Arabic RTL first) */}
            <div className="lg:col-span-7 flex flex-col text-right">
              <div className="mb-3">
                <Badge variant="rose" size="md">
                  خدمة مجانية مع كل بوكس 💌
                </Badge>
              </div>

              <h2 className="text-h2 md:text-h1 font-bold text-charcoal mb-4">
                اكتبي رسالتك بنفسك!
              </h2>

              <p className="text-body text-text-muted leading-relaxed mb-6">
                الهدية مش بس قطع ملابس ومستلزمات، الهدية هي الكلمة الطيبة اللي بتوصل من القلب.
                اكتبي رسالتك وسنقوم بطباعتها على كارت إهداء كلاسيكي فاخر داخل ظرف مختوم ومرفق مع البوكس مجاناً.
              </p>

              {/* Form Controls */}
              <div className="space-y-4 mb-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-small font-semibold text-charcoal mb-1">
                      اسم المهدى إليها / الأم:
                    </label>
                    <input
                      type="text"
                      value={recipientName}
                      onChange={(e) => setRecipientName(e.target.value)}
                      placeholder="مثال: سارة، نهى، أم يونس..."
                      className="w-full h-11 px-4 rounded-xl border border-border bg-cream/40 focus:bg-white focus:outline-none focus:ring-2 focus:ring-taupe-dark text-small text-charcoal"
                    />
                  </div>

                  <div>
                    <label className="block text-small font-semibold text-charcoal mb-1">
                      من (اسمك أو توقيعك):
                    </label>
                    <input
                      type="text"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="مثال: ياسمين، خالتو منى، زملاء العمل..."
                      className="w-full h-11 px-4 rounded-xl border border-border bg-cream/40 focus:bg-white focus:outline-none focus:ring-2 focus:ring-taupe-dark text-small text-charcoal"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-small font-semibold text-charcoal mb-1">
                    نص رسالة الإهداء:
                  </label>
                  <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="اكتبي كلماتك اللطيفة هنا..."
                    className="w-full p-4 rounded-xl border border-border bg-cream/40 focus:bg-white focus:outline-none focus:ring-2 focus:ring-taupe-dark text-small text-charcoal leading-relaxed resize-none"
                  />
                </div>

                {/* Card Theme Selector */}
                <div>
                  <label className="block text-small font-semibold text-charcoal mb-2">
                    لون كارت الإهداء المفضل:
                  </label>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setCardDesign("cream")}
                      className={`h-9 px-4 rounded-full text-small font-medium border transition-all ${
                        cardDesign === "cream"
                          ? "bg-taupe-dark text-white border-taupe-dark"
                          : "bg-cream text-charcoal border-border"
                      }`}
                    >
                      كريمي ملكي
                    </button>
                    <button
                      type="button"
                      onClick={() => setCardDesign("rose")}
                      className={`h-9 px-4 rounded-full text-small font-medium border transition-all ${
                        cardDesign === "rose"
                          ? "bg-taupe-dark text-white border-taupe-dark"
                          : "bg-rose-light text-charcoal border-rose/40"
                      }`}
                    >
                      وردي دافئ
                    </button>
                    <button
                      type="button"
                      onClick={() => setCardDesign("sage")}
                      className={`h-9 px-4 rounded-full text-small font-medium border transition-all ${
                        cardDesign === "sage"
                          ? "bg-taupe-dark text-white border-taupe-dark"
                          : "bg-sage-light text-charcoal border-sage/40"
                      }`}
                    >
                      أخضر هادئ
                    </button>
                  </div>
                </div>
              </div>

              {/* Submit CTA */}
              <div className="flex items-center gap-4">
                <Button
                  variant="primary"
                  size="lg"
                  onClick={handleSave}
                  icon={<FeatherPenIcon size={18} />}
                  iconPosition="right"
                >
                  {saved ? "تم حفظ الرسالة بنجاح ✓" : "اعتماد كارت الإهداء مع البوكس"}
                </Button>
              </div>
            </div>

            {/* Left: Realistic Gift Card Preview Mockup with Craft Photography */}
            <div className="lg:col-span-5 flex flex-col items-center gap-4">
              <div className="w-full max-w-sm">
                <div className="text-center mb-2">
                  <span className="text-caption text-text-muted font-medium inline-flex items-center gap-1">
                    <SparklesIcon size={14} className="text-taupe" />
                    معاينة حية لشكل كارت الإهداء
                  </span>
                </div>

                {/* Card Container */}
                <div
                  className={`relative rounded-2xl border-2 p-6 sm:p-7 shadow-card transition-all duration-300 ${cardBgs[cardDesign]}`}
                >
                  {/* Card Header & Brand Stamp */}
                  <div className="flex items-center justify-between pb-3 border-b border-charcoal/10 mb-3">
                    <span className="text-caption font-bold text-taupe-dark tracking-widest font-sans uppercase">
                      DAFA GIFT CARD
                    </span>
                    <div className="w-6 h-6 rounded-full bg-taupe/20 flex items-center justify-center text-taupe-dark text-xs font-bold">
                      د
                    </div>
                  </div>

                  {/* To: Recipient */}
                  <div className="mb-2">
                    <span className="text-caption text-text-muted">إلى العزيزة: </span>
                    <span className="text-body font-bold text-taupe-dark">
                      {recipientName || "اسم المستلم"}
                    </span>
                  </div>

                  {/* Message Body */}
                  <p className="text-small text-charcoal leading-relaxed font-normal min-h-[70px] whitespace-pre-wrap italic">
                    "{message || "اكتبي رسالتك لتظهر هنا في المعاينة..."}"
                  </p>

                  {/* From: Sender */}
                  <div className="pt-3 border-t border-charcoal/10 flex items-center justify-between mt-3">
                    <div className="flex flex-col">
                      <span className="text-caption text-text-muted">مع كل الحب:</span>
                      <span className="text-small font-bold text-taupe-dark">
                        {senderName || "اسمك"}
                      </span>
                    </div>

                    {/* Wax Seal or Heart Emblem */}
                    <div className="w-8 h-8 rounded-full bg-rose/60 border border-rose flex items-center justify-center shadow-xs text-sm">
                      💌
                    </div>
                  </div>
                </div>

                {/* Craft packaging photo strip */}
                <div className="mt-4 rounded-xl overflow-hidden border border-border shadow-soft flex items-center bg-cream/70 p-2 gap-3">
                  <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                    <img
                      src="/images/luxury-ribbon-packaging.jpg"
                      alt="تغليف يدوي فاخر بشرائط الستان"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="text-right">
                    <span className="text-caption font-bold text-charcoal block">
                      تغليف يدوي فاخر
                    </span>
                    <span className="text-[11px] text-text-muted leading-tight block">
                      نربط كل شريط ستان ونختم كل ظرف بعناية وحب
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CustomMessageSection;
