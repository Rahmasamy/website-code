"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/shared/components/common/Buttons/Button";

export function CheckoutPage() {
  const router = useRouter();

  // Form states
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("01");
  const [area, setArea] = useState("العبور / العبور الجديدة");
  const [city, setCity] = useState("القليوبية");
  const [addressDetails, setAddressDetails] = useState("");
  const [deliveryNotes, setDeliveryNotes] = useState("");
  const [recipientName, setRecipientName] = useState("");
  const [recipientPhone, setRecipientPhone] = useState("");
  const [giftMessage, setGiftMessage] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"cod" | "online">("cod");

  // Interaction & validation state
  const [phoneError, setPhoneError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showLoadingPreview, setShowLoadingPreview] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Simple validation
    if (!phone || phone.length < 11) {
      setPhoneError("من فضلك اكتبي رقم موبايل صحيح");
      return;
    }
    setPhoneError("");

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      router.push("/order-success");
    }, 1500);
  };

  return (
    <div className="py-8 md:py-14 bg-cream/30 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 xl:px-20">
        {/* Page Title */}
        <div className="mb-8 text-right">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-charcoal tracking-tight">
            إتمام الطلب
          </h1>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Right Column: Checkout Forms (Arabic RTL First) */}
            <div className="lg:col-span-8 flex flex-col space-y-6 text-right">
              {/* Card 1: بياناتك */}
              <div className="bg-white rounded-2xl border border-border p-6 shadow-soft space-y-4">
                <h3 className="text-h3 font-bold text-charcoal pb-2 border-b border-border/80">
                  بياناتك
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-small font-semibold text-charcoal mb-1.5">
                      الاسم
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="الاسم بالكامل"
                      className="w-full h-11 px-4 rounded-xl border border-border bg-white text-small text-charcoal focus:outline-none focus:ring-2 focus:ring-taupe-dark"
                    />
                  </div>

                  <div>
                    <label className="block text-small font-semibold text-charcoal mb-1.5">
                      رقم الموبايل
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (phoneError) setPhoneError("");
                      }}
                      placeholder="01xxxxxxxxx"
                      dir="ltr"
                      className={`w-full h-11 px-4 rounded-xl border text-small text-charcoal focus:outline-none focus:ring-2 text-right ${
                        phoneError
                          ? "border-error focus:ring-error bg-red-50/20"
                          : "border-border bg-white focus:ring-taupe-dark"
                      }`}
                    />
                    {phoneError && (
                      <span className="text-caption text-error block mt-1">
                        {phoneError}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Card 2: عنوان التوصيل */}
              <div className="bg-white rounded-2xl border border-border p-6 shadow-soft space-y-4">
                <h3 className="text-h3 font-bold text-charcoal pb-2 border-b border-border/80">
                  عنوان التوصيل
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-small font-semibold text-charcoal mb-1.5">
                      المنطقة
                    </label>
                    <div className="relative">
                      <select
                        value={area}
                        onChange={(e) => setArea(e.target.value)}
                        className="w-full h-11 px-4 rounded-xl border border-border bg-white text-small text-charcoal focus:outline-none focus:ring-2 focus:ring-taupe-dark appearance-none cursor-pointer"
                      >
                        <option value="العبور / العبور الجديدة">
                          العبور / العبور الجديدة
                        </option>
                        <option value="القاهرة الجديدة / التجمع">
                          القاهرة الجديدة / التجمع
                        </option>
                        <option value="الشروق / بدر">الشروق / بدر</option>
                        <option value="مدينة نصر / مصر الجديدة">
                          مدينة نصر / مصر الجديدة
                        </option>
                        <option value="الجيزة والشيخ زايد">الجيزة والشيخ زايد</option>
                      </select>
                      <div className="absolute left-3.5 top-3.5 pointer-events-none text-text-muted text-xs">
                        ▼
                      </div>
                    </div>
                    <span className="text-[11px] text-text-muted block mt-1">
                      التوصيل متاح حالياً في المنطقتين
                    </span>
                  </div>

                  <div>
                    <label className="block text-small font-semibold text-charcoal mb-1.5">
                      المدينة
                    </label>
                    <input
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="القليوبية / القاهرة"
                      className="w-full h-11 px-4 rounded-xl border border-border bg-white text-small text-charcoal focus:outline-none focus:ring-2 focus:ring-taupe-dark"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-small font-semibold text-charcoal mb-1.5">
                      العنوان بالتفصيل
                    </label>
                    <input
                      type="text"
                      required
                      value={addressDetails}
                      onChange={(e) => setAddressDetails(e.target.value)}
                      placeholder="الشارع، العمارة، الدور"
                      className="w-full h-11 px-4 rounded-xl border border-border bg-white text-small text-charcoal focus:outline-none focus:ring-2 focus:ring-taupe-dark"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-small font-semibold text-charcoal mb-1.5">
                      ملاحظات للتوصيل
                    </label>
                    <input
                      type="text"
                      value={deliveryNotes}
                      onChange={(e) => setDeliveryNotes(e.target.value)}
                      placeholder="اختياري (مثال: موعد تسليم مفضل أو علامة مميزة)"
                      className="w-full h-11 px-4 rounded-xl border border-border bg-white text-small text-charcoal focus:outline-none focus:ring-2 focus:ring-taupe-dark"
                    />
                  </div>
                </div>
              </div>

              {/* Card 3: هدية؟ */}
              <div className="bg-white rounded-2xl border border-border p-6 shadow-soft space-y-4">
                <div className="flex items-center justify-between pb-2 border-b border-border/80">
                  <h3 className="text-h3 font-bold text-charcoal">هدية؟</h3>
                  <span className="text-caption text-text-muted">
                    لو هتبعت لأحد ثاني
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-small font-semibold text-charcoal mb-1.5">
                      اسم المستلمة
                    </label>
                    <input
                      type="text"
                      value={recipientName}
                      onChange={(e) => setRecipientName(e.target.value)}
                      placeholder="اسم المستلمة"
                      className="w-full h-11 px-4 rounded-xl border border-border bg-white text-small text-charcoal focus:outline-none focus:ring-2 focus:ring-taupe-dark"
                    />
                  </div>

                  <div>
                    <label className="block text-small font-semibold text-charcoal mb-1.5">
                      موبايل المستلمة
                    </label>
                    <input
                      type="tel"
                      value={recipientPhone}
                      onChange={(e) => setRecipientPhone(e.target.value)}
                      placeholder="01xxxxxxxxx"
                      dir="ltr"
                      className="w-full h-11 px-4 rounded-xl border border-border bg-white text-small text-charcoal focus:outline-none focus:ring-2 focus:ring-taupe-dark text-right"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-small font-semibold text-charcoal mb-1.5">
                      رسالة الهدية
                    </label>
                    <textarea
                      rows={3}
                      maxLength={150}
                      value={giftMessage}
                      onChange={(e) => setGiftMessage(e.target.value)}
                      placeholder="اكتبي رسالتك..."
                      className="w-full p-3.5 rounded-xl border border-border bg-white text-small text-charcoal focus:outline-none focus:ring-2 focus:ring-taupe-dark resize-none leading-relaxed"
                    />
                    <div className="text-left text-caption text-text-muted">
                      {giftMessage.length} / 150
                    </div>
                  </div>
                </div>
              </div>

              {/* Card 4: طريقة الدفع (للتأكيد) */}
              <div className="bg-white rounded-2xl border border-border p-6 shadow-soft space-y-3">
                <h3 className="text-h3 font-bold text-charcoal pb-2 border-b border-border/80">
                  طريقة الدفع (للتأكيد)
                </h3>

                <div className="space-y-3 pt-2">
                  <label className="flex items-center gap-3 cursor-pointer select-none">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="cod"
                      checked={paymentMethod === "cod"}
                      onChange={() => setPaymentMethod("cod")}
                      className="w-4 h-4 text-taupe-dark accent-[#6F574C] cursor-pointer"
                    />
                    <span className="text-small font-semibold text-charcoal">
                      الدفع عند الاستلام — لو متاح
                    </span>
                  </label>

                  <label className="flex items-center gap-3 cursor-pointer select-none">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="online"
                      checked={paymentMethod === "online"}
                      onChange={() => setPaymentMethod("online")}
                      className="w-4 h-4 text-taupe-dark accent-[#6F574C] cursor-pointer"
                    />
                    <span className="text-small text-text-muted">
                      دفع إلكتروني — لو متاح (البوابة لم تُحدد)
                    </span>
                  </label>
                </div>
              </div>
            </div>

            {/* Left Column: Order Summary (Arabic RTL Second) */}
            <div className="lg:col-span-4 flex flex-col space-y-4 text-right sticky top-28">
              <div className="bg-white rounded-2xl border border-border p-6 shadow-soft space-y-4">
                <h3 className="text-h3 font-bold text-charcoal pb-3 border-b border-border/80">
                  ملخص الطلب
                </h3>

                {/* Item Thumbnail & Name */}
                <div className="flex items-center justify-between pb-3 border-b border-border/60 text-small">
                  <div className="flex items-center gap-2">
                    <div className="w-12 h-12 rounded-xl overflow-hidden border border-border flex-shrink-0">
                      <img
                        src="/images/hero-box.jpg"
                        alt="إيسنشيال بوكس"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <span className="font-bold text-charcoal block">
                        إيسنشيال بوكس × 1
                      </span>
                      <span className="text-caption text-text-muted">
                        جاهز للإهداء
                      </span>
                    </div>
                  </div>
                  <span className="font-bold text-charcoal">899 ج.م</span>
                </div>

                {/* Breakdown */}
                <div className="space-y-2 text-small">
                  <div className="flex justify-between text-text-muted">
                    <span>المجموع الفرعي</span>
                    <span className="font-bold text-charcoal">899 ج.م</span>
                  </div>

                  <div className="flex justify-between text-text-muted">
                    <span>التوصيل</span>
                    <span className="font-medium text-taupe-dark">
                      للتأكيد حسب المنطقة
                    </span>
                  </div>
                </div>

                {/* Total */}
                <div className="pt-3 border-t border-border flex justify-between items-baseline">
                  <span className="text-body font-bold text-charcoal">الإجمالي</span>
                  <div className="text-2xl font-extrabold text-charcoal">
                    899 <span className="text-small font-normal text-text-muted">ج.م</span>
                  </div>
                </div>

                {/* Submit Action */}
                <div className="pt-3">
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    fullWidth
                    isLoading={isLoading}
                    className="font-bold"
                  >
                    تأكيد الطلب
                  </Button>
                </div>

                {/* Loading state preview button matching the design sheet */}
                <div className="pt-3 border-t border-border/60 text-center">
                  <button
                    type="button"
                    onClick={() => setShowLoadingPreview(!showLoadingPreview)}
                    className="text-caption text-text-muted hover:underline"
                  >
                    {showLoadingPreview ? "إخفاء حالة التحميل" : "معاينة حالة التحميل (حالة التصميم)"}
                  </button>

                  {showLoadingPreview && (
                    <div className="mt-3">
                      <span className="text-caption text-text-muted block mb-1">
                        حالة التحميل بعد الضغط:
                      </span>
                      <Button
                        variant="secondary"
                        size="md"
                        fullWidth
                        isLoading={true}
                        disabled
                        className="opacity-90"
                      >
                        جاري تأكيد الطلب...
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CheckoutPage;
