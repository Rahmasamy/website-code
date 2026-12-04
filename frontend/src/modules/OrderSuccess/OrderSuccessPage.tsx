"use client";

import React from "react";
import Link from "next/link";
import { Button } from "@/shared/components/common/Buttons/Button";

interface OrderSuccessPageProps {
  orderNumber?: string;
}

export function OrderSuccessPage({
  orderNumber = "DAFA-84291",
}: OrderSuccessPageProps) {
  return (
    <div className="py-12 md:py-20 bg-cream/30 min-h-screen">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
        {/* Soft Circular Checkmark Icon matching the image */}
        <div className="w-20 h-20 rounded-full bg-[#B8C4B5]/50 flex items-center justify-center text-taupe-dark text-3xl font-bold mx-auto mb-6 shadow-soft">
          <svg
            className="w-10 h-10 text-charcoal/80"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>

        {/* Headline */}
        <h1 className="text-3xl sm:text-4xl font-extrabold text-charcoal tracking-tight mb-2">
          تم استلام طلبك
        </h1>

        {/* Order Number */}
        <p className="text-body text-text-muted mb-10">
          رقم الطلب: <span className="font-bold text-charcoal">#{orderNumber}</span>
        </p>

        {/* Card 1: ملخص الطلب matching the design */}
        <div className="bg-white rounded-2xl border border-border p-6 shadow-soft text-right mb-6">
          <h3 className="text-h3 font-bold text-charcoal pb-3 border-b border-border/80 mb-4">
            ملخص الطلب
          </h3>

          {/* Item details */}
          <div className="flex items-center justify-between pb-4 border-b border-border/60 text-small">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl overflow-hidden border border-border bg-rose-light/40 flex-shrink-0">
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

          {/* Subtotal & Delivery */}
          <div className="py-3 space-y-2 text-small">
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
        </div>

        {/* Card 2: إيه اللي هيحصل بعد كده؟ matching the design */}
        <div className="bg-white rounded-2xl border border-border p-6 shadow-soft text-right mb-8">
          <h3 className="text-body sm:text-h3 font-bold text-charcoal mb-4">
            إيه اللي هيحصل بعد كده؟
          </h3>

          <ol className="space-y-2 text-small text-text-muted leading-relaxed list-decimal list-inside pr-1">
            <li>هنراجع الطلب ونتواصل معاكي للتأكيد</li>
            <li>بنجهّز البوكس وبنغلّفه بكل حب</li>
            <li>التوصيل (الميعاد والرسوم للتأكيد حسب عنوانك)</li>
          </ol>
        </div>

        {/* Action Buttons: WhatsApp & Continue Shopping */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="https://wa.me"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto"
          >
            <Button
              variant="primary"
              size="lg"
              className="w-full sm:w-auto bg-[#6F574C] hover:bg-[#5A453B]"
            >
              تواصلي معانا على واتساب
            </Button>
          </a>

          <Link href="/shop" className="w-full sm:w-auto">
            <Button
              variant="outline"
              size="lg"
              className="w-full sm:w-auto border-border text-charcoal hover:border-taupe-dark"
            >
              كمّلي تسوق
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default OrderSuccessPage;
