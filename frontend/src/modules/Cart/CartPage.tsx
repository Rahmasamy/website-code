"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Button } from "@/shared/components/common/Buttons/Button";

interface CartItem {
  id: string;
  title: string;
  subtitle: string;
  price: number;
  quantity: number;
  imageUrl: string;
  giftMessage?: string;
}

export function CartPage() {
  const [items, setItems] = useState<CartItem[]>([
    {
      id: "essential-box",
      title: "إيسنشيال بوكس",
      subtitle: "بوكس أساسي — جاهز للإهداء",
      price: 899,
      quantity: 1,
      imageUrl: "/images/hero-box.jpg",
      giftMessage:
        "مبروك على القمر الجديد! بنتمنالكم أيام مليانة حب وهدوء ودفا 🤍",
    },
  ]);

  const [couponCode, setCouponCode] = useState("");
  const [couponApplied, setCouponApplied] = useState(false);
  const [showEmptyPreview, setShowEmptyPreview] = useState(false);

  // Stepper handlers
  const updateQuantity = (id: string, delta: number) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const newQty = Math.max(1, item.quantity + delta);
          return { ...item, quantity: newQty };
        }
        return item;
      })
    );
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = couponApplied ? Math.round(subtotal * 0.1) : 0;
  const total = subtotal - discount;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (couponCode.trim()) {
      setCouponApplied(true);
    }
  };

  return (
    <div className="py-8 md:py-14 bg-cream/30 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 xl:px-20">
        {/* Page Title */}
        <div className="mb-8 text-right">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-charcoal tracking-tight">
            سلة التسوق
          </h1>
        </div>

        {items.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Right Column: Cart Items List (Arabic RTL First) */}
            <div className="lg:col-span-8 flex flex-col space-y-4 text-right">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl border border-border p-5 sm:p-6 shadow-soft flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
                >
                  {/* Thumbnail & Title */}
                  <div className="flex items-start gap-4 flex-1">
                    <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden border border-rose/30 bg-rose-light/40 flex-shrink-0">
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="flex flex-col flex-1">
                      <h3 className="text-h3 font-bold text-charcoal mb-1">
                        {item.title}
                      </h3>
                      <span className="text-small text-text-muted mb-3">
                        {item.subtitle}
                      </span>

                      {/* Gift Message Card preview matching the design */}
                      {item.giftMessage && (
                        <div className="bg-rose-light/50 border border-rose/30 rounded-xl p-3 text-caption text-charcoal">
                          <span className="font-bold text-taupe-dark block mb-1">
                            رسالة الهدية:
                          </span>
                          <p className="italic leading-relaxed">
                            "{item.giftMessage}"
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Quantity Stepper, Delete, and Price */}
                  <div className="flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto gap-4 pt-4 sm:pt-0 border-t sm:border-t-0 border-border">
                    <div className="flex items-center gap-3">
                      {/* Stepper */}
                      <div className="flex items-center justify-between h-9 px-3 rounded-full border border-border bg-white text-charcoal w-28 select-none shadow-xs">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, -1)}
                          className="w-6 h-6 rounded-full flex items-center justify-center hover:bg-cream text-base font-bold text-taupe-dark cursor-pointer"
                        >
                          -
                        </button>
                        <span className="font-bold text-small text-charcoal">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, 1)}
                          className="w-6 h-6 rounded-full flex items-center justify-center hover:bg-cream text-base font-bold text-taupe-dark cursor-pointer"
                        >
                          +
                        </button>
                      </div>

                      {/* Delete */}
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        className="text-small text-text-muted hover:text-error transition-colors cursor-pointer"
                      >
                        حذف
                      </button>
                    </div>

                    {/* Price */}
                    <div className="text-h3 font-extrabold text-charcoal">
                      {item.price * item.quantity} ج.م
                    </div>
                  </div>
                </div>
              ))}

              {/* Back to shopping link matching the image */}
              <div className="pt-2 text-right">
                <Link
                  href="/shop"
                  className="inline-flex items-center gap-1.5 text-small font-semibold text-taupe-dark hover:underline"
                >
                  <span>→</span>
                  <span>كمّلي تسوق</span>
                </Link>
              </div>
            </div>

            {/* Left Column: Order Summary (Arabic RTL Second) */}
            <div className="lg:col-span-4 flex flex-col space-y-4 text-right">
              <div className="bg-white rounded-2xl border border-border p-6 shadow-soft space-y-4">
                <h3 className="text-h3 font-bold text-charcoal pb-3 border-b border-border/80">
                  ملخص الطلب
                </h3>

                {/* Items Mini Summary matching the image */}
                <div className="space-y-3 pb-3 border-b border-border/60">
                  {items.map((item) => (
                    <div key={item.id} className="flex items-center justify-between text-small">
                      <div className="flex items-center gap-2">
                        <div className="w-10 h-10 rounded-lg overflow-hidden border border-border flex-shrink-0">
                          <img
                            src={item.imageUrl}
                            alt={item.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div>
                          <span className="font-bold text-charcoal block">
                            {item.title} × {item.quantity}
                          </span>
                          <span className="text-caption text-text-muted">
                            جاهز للإهداء
                          </span>
                        </div>
                      </div>
                      <span className="font-bold text-charcoal">
                        {item.price * item.quantity} ج.م
                      </span>
                    </div>
                  ))}
                </div>

                {/* Subtotal & Delivery */}
                <div className="space-y-2 text-small">
                  <div className="flex justify-between text-text-muted">
                    <span>المجموع الفرعي</span>
                    <span className="font-bold text-charcoal">{subtotal} ج.م</span>
                  </div>

                  <div className="flex justify-between text-text-muted">
                    <span>التوصيل</span>
                    <span className="font-medium text-taupe-dark">
                      للتأكيد حسب المنطقة
                    </span>
                  </div>

                  {couponApplied && (
                    <div className="flex justify-between text-sage-dark font-medium">
                      <span>خصم الكوبون (10%)</span>
                      <span>-{discount} ج.م</span>
                    </div>
                  )}
                </div>

                {/* Total */}
                <div className="pt-3 border-t border-border flex justify-between items-baseline">
                  <span className="text-body font-bold text-charcoal">الإجمالي</span>
                  <div className="text-2xl font-extrabold text-charcoal">
                    {total} <span className="text-small font-normal text-text-muted">ج.م</span>
                  </div>
                </div>

                {/* Coupon Code Form */}
                <form onSubmit={handleApplyCoupon} className="pt-2 flex gap-2">
                  <input
                    type="text"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    placeholder="كود الخصم"
                    className="flex-1 h-10 px-3.5 rounded-full border border-border bg-cream/40 text-small text-charcoal focus:bg-white focus:outline-none focus:ring-2 focus:ring-taupe-dark"
                  />
                  <button
                    type="submit"
                    className="h-10 px-5 rounded-full border border-border bg-white text-small font-semibold text-charcoal hover:border-taupe-dark hover:bg-cream transition-colors cursor-pointer"
                  >
                    تطبيق
                  </button>
                </form>

                {/* Checkout CTA Button */}
                <div className="pt-2">
                  <Link href="/checkout" className="block w-full">
                    <Button variant="primary" size="lg" fullWidth className="font-bold">
                      إتمام الطلب
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Empty State matching design sheet */
          <div className="bg-white rounded-2xl border border-border p-10 sm:p-14 text-center max-w-lg mx-auto shadow-soft my-8">
            <div className="w-16 h-16 rounded-full bg-cream flex items-center justify-center text-3xl mx-auto mb-4">
              🛒
            </div>
            <h3 className="text-h3 font-bold text-charcoal mb-2">
              السلة فاضية
            </h3>
            <p className="text-small text-text-muted mb-6">
              ابدأي باختيار بوكس مناسب لمناسبتك واحتفلي بأحلى اللحظات
            </p>
            <Link href="/shop">
              <Button variant="primary" size="md">
                تسوقي البوكسات
              </Button>
            </Link>
          </div>
        )}

        {/* Toggle Empty State Preview matching the screenshot */}
        <div className="mt-20 pt-10 border-t border-border/80 text-center">
          <button
            onClick={() => setShowEmptyPreview(!showEmptyPreview)}
            className="text-caption font-semibold text-taupe-dark hover:underline cursor-pointer"
          >
            {showEmptyPreview ? "إخفاء معاينة السلة الفارغة" : "عرض معاينة السلة الفارغة (حالة التصميم)"}
          </button>

          {showEmptyPreview && (
            <div className="mt-6 bg-white rounded-2xl border border-border p-8 max-w-md mx-auto shadow-soft animate-in fade-in duration-200 text-center">
              <h4 className="text-h3 font-bold text-charcoal mb-2">
                السلة فاضية (حالة السلة الفارغة)
              </h4>
              <p className="text-small text-text-muted mb-6">
                ابدأي باختيار بوكس مناسب
              </p>
              <Link href="/shop">
                <Button variant="primary" size="md">
                  تسوقي البوكسات
                </Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default CartPage;
