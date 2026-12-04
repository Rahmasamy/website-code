"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Badge } from "@/shared/components/common/Badges/Badge";
import { Button } from "@/shared/components/common/Buttons/Button";
import { ProductCard } from "@/shared/components/common/Cards/ProductCard";
import {
  ChevronDownIcon,
  SparklesIcon,
} from "@/shared/components/icons/Icons";
import { ALL_BOXES, DetailedBox } from "@/shared/lib/consts/boxesData";

interface SingleBoxPageProps {
  boxId?: string;
}

export function SingleBoxPage({ boxId = "essential-box" }: SingleBoxPageProps) {
  // Resolve box data or fallback to essential-box
  const box: DetailedBox = ALL_BOXES[boxId] || ALL_BOXES["essential-box"];

  // State
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [giftCardEnabled, setGiftCardEnabled] = useState(true);
  const [giftMessage, setGiftMessage] = useState("");
  const [careOpen, setCareOpen] = useState(false);
  const [shippingOpen, setShippingOpen] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);

  const activeImage = box.images[selectedImageIndex] || box.images[0];
  const totalPrice = box.price * quantity;

  const handleAddToCart = () => {
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2500);
  };

  // Related boxes
  const relatedBoxes = box.relatedIds
    .map((id) => ALL_BOXES[id])
    .filter(Boolean);

  return (
    <div className="py-8 md:py-14 bg-cream/30 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 xl:px-20">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-caption text-text-muted mb-8 select-none">
          <Link href="/" className="hover:text-taupe-dark transition-colors">
            الرئيسية
          </Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-taupe-dark transition-colors">
            تسوقي البوكسات
          </Link>
          <span>/</span>
          <span className="font-semibold text-charcoal">{box.title}</span>
        </nav>

        {/* Main Product Section: Two Columns (Right: Details, Left: Gallery) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start mb-20">
          {/* Right Column: Details, Contents, Personal Message, and CTA (Arabic RTL First) */}
          <div className="lg:col-span-7 flex flex-col text-right order-2 lg:order-1">
            {/* Tag Badge */}
            <div className="mb-3">
              <Badge variant={box.tagVariant} size="sm">
                {box.tag}
              </Badge>
            </div>

            {/* Title */}
            <h1 className="text-3xl sm:text-4xl lg:text-[40px] font-extrabold text-charcoal tracking-tight mb-2">
              {box.title}
            </h1>

            {/* Price */}
            <div className="flex items-baseline gap-2 mb-4">
              <span className="text-3xl font-extrabold text-charcoal">
                {box.price}
              </span>
              <span className="text-body font-semibold text-text-muted">ج.م</span>
              {box.originalPrice && (
                <span className="text-body text-text-muted/60 line-through mr-2">
                  {box.originalPrice} ج.م
                </span>
              )}
            </div>

            {/* Description & Age Category */}
            <div className="text-small text-text-muted leading-relaxed mb-6 space-y-1">
              <p>{box.subtitle} — جاهز للإهداء</p>
              <p className="text-charcoal font-medium">
                الفئة العمرية: {box.ageCategory}
              </p>
            </div>

            {/* Box Contents Table ("إيه جوّه البوكس") matching the image */}
            <div className="bg-white rounded-2xl border border-border p-5 sm:p-6 mb-6 shadow-soft">
              <div className="flex items-center justify-between pb-3 border-b border-border/70 mb-4">
                <h3 className="text-body font-bold text-charcoal">
                  إيه جوّه البوكس
                </h3>
                <span className="text-[11px] font-medium text-text-muted bg-cream px-2.5 py-1 rounded-full border border-border">
                  محتويات معتمدة ومختارة بعناية
                </span>
              </div>

              <div className="divide-y divide-border/50">
                {box.contents.map((item, index) => (
                  <div
                    key={index}
                    className="py-2.5 flex items-center justify-between text-small"
                  >
                    <span className="font-semibold text-charcoal flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-taupe-dark inline-block" />
                      {item.name}
                    </span>
                    <span className="text-caption font-medium text-text-muted bg-cream/70 px-2.5 py-0.5 rounded-full border border-border/60">
                      {item.badge}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Gift Card & Message Box ("جاهز للإهداء") matching the image */}
            <div className="bg-[#FAF7F2] rounded-2xl border border-[#E4DBD1] p-5 sm:p-6 mb-6 shadow-soft">
              <div className="flex items-center justify-between mb-3">
                <span className="text-small font-bold text-charcoal flex items-center gap-2">
                  <span>جاهز للإهداء (تغليف فاخر + كارت مجاني)</span>
                  <span className="text-xs">🎁</span>
                </span>

                {/* Custom Toggle Switch */}
                <button
                  type="button"
                  onClick={() => setGiftCardEnabled(!giftCardEnabled)}
                  className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                    giftCardEnabled ? "bg-taupe-dark" : "bg-border"
                  }`}
                  role="switch"
                  aria-checked={giftCardEnabled}
                >
                  <span
                    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-md ring-0 transition duration-200 ease-in-out ${
                      giftCardEnabled ? "-translate-x-5" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>

              {giftCardEnabled && (
                <div className="space-y-2 animate-in fade-in duration-200">
                  <textarea
                    rows={3}
                    maxLength={150}
                    value={giftMessage}
                    onChange={(e) => setGiftMessage(e.target.value)}
                    placeholder="اكتبي رسالتك هنا لنطبعها بخط يد أنيق على كارت الإهداء مجاناً..."
                    className="w-full p-3.5 rounded-xl border border-border bg-white text-small text-charcoal focus:outline-none focus:ring-2 focus:ring-taupe-dark placeholder:text-text-muted/60 resize-none leading-relaxed"
                  />
                  <div className="flex justify-between items-center text-caption text-text-muted">
                    <span className="text-[11px]">
                      تغليف راقٍ بشريط ستان وكارت إهداء مجاني مع هذا البوكس
                    </span>
                    <span>{giftMessage.length} / 150</span>
                  </div>
                </div>
              )}
            </div>

            {/* Quantity Selector & Add to Cart CTA matching the image */}
            <div className="flex flex-col sm:flex-row items-stretch gap-4 mb-5">
              {/* Stepper */}
              <div className="flex items-center justify-between min-h-[3rem] px-4 rounded-full border border-border bg-white text-charcoal w-full sm:w-36 select-none shadow-xs">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-cream text-lg font-bold text-taupe-dark transition-colors cursor-pointer"
                  disabled={quantity <= 1}
                >
                  -
                </button>
                <span className="font-bold text-body text-charcoal">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-cream text-lg font-bold text-taupe-dark transition-colors cursor-pointer"
                >
                  +
                </button>
              </div>

              {/* Add to Cart Button */}
              {addedToCart ? (
                <Link href="/cart" className="flex-1">
                  <Button
                    variant="primary"
                    size="lg"
                    fullWidth
                    className="text-body sm:text-h3 font-bold bg-[#5A453B]"
                  >
                    تمت الإضافة! عرض السلة وإتمام الطلب
                  </Button>
                </Link>
              ) : (
                <Button
                  variant="primary"
                  size="lg"
                  onClick={handleAddToCart}
                  fullWidth
                  className="text-body sm:text-h3 font-bold"
                >
                  أضيفي للسلة — {totalPrice} ج.م
                </Button>
              )}
            </div>

            {/* Delivery & Substitution reassurance notes */}
            <div className="text-caption text-text-muted leading-relaxed space-y-1 mb-6 pb-6 border-b border-border/80">
              <p>• التوصيل متاح لجميع المحافظات حتى باب البيت مع خيار الدفع عند الاستلام.</p>
              <p>• لو احتجنا نستبدل أي قطعة، بنرجعلك وناخد موافقتك الأول لضمان رضاكِ التام.</p>
            </div>

            {/* Expandable Accordions: Care & Safety, Shipping & Returns */}
            <div className="space-y-3">
              {/* Accordion 1: Care & Safety */}
              <div className="border border-border rounded-xl overflow-hidden bg-white">
                <button
                  type="button"
                  onClick={() => setCareOpen(!careOpen)}
                  className="w-full p-4 flex items-center justify-between text-right text-small font-bold text-charcoal hover:bg-cream/40 transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <span>العناية والأمان</span>
                    <SparklesIcon size={16} className="text-taupe" />
                  </span>
                  <span
                    className={`transition-transform duration-200 text-taupe-dark ${
                      careOpen ? "rotate-180" : ""
                    }`}
                  >
                    <ChevronDownIcon size={16} />
                  </span>
                </button>
                {careOpen && (
                  <div className="p-4 pt-0 text-small text-text-muted leading-relaxed border-t border-border/40 animate-in fade-in duration-200">
                    <p>{box.careInstructions}</p>
                  </div>
                )}
              </div>

              {/* Accordion 2: Delivery & Returns */}
              <div className="border border-border rounded-xl overflow-hidden bg-white">
                <button
                  type="button"
                  onClick={() => setShippingOpen(!shippingOpen)}
                  className="w-full p-4 flex items-center justify-between text-right text-small font-bold text-charcoal hover:bg-cream/40 transition-colors cursor-pointer"
                >
                  <span>التوصيل والإرجاع</span>
                  <span
                    className={`transition-transform duration-200 text-taupe-dark ${
                      shippingOpen ? "rotate-180" : ""
                    }`}
                  >
                    <ChevronDownIcon size={16} />
                  </span>
                </button>
                {shippingOpen && (
                  <div className="p-4 pt-0 text-small text-text-muted leading-relaxed border-t border-border/40 animate-in fade-in duration-200">
                    <p>{box.shippingInfo}</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Left Column: Product Photography Gallery (Arabic RTL Second) */}
          <div className="lg:col-span-5 flex flex-col items-center order-1 lg:order-2 sticky top-28">
            {/* Main Active Image Display */}
            <div className="w-full aspect-square rounded-3xl overflow-hidden border border-border shadow-card bg-white relative group mb-4">
              <img
                src={activeImage}
                alt={box.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute top-4 right-4">
                <Badge variant={box.tagVariant} size="sm" className="bg-white/95 backdrop-blur-sm shadow-xs">
                  {box.tag}
                </Badge>
              </div>
            </div>

            {/* 4 Interactive Thumbnails matching the image (1, 2, 3, 4) */}
            <div className="grid grid-cols-4 gap-3 w-full">
              {box.images.slice(0, 4).map((imgUrl, idx) => {
                const isSelected = selectedImageIndex === idx;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedImageIndex(idx)}
                    className={`relative aspect-square rounded-2xl overflow-hidden border-2 transition-all duration-200 cursor-pointer p-0.5 ${
                      isSelected
                        ? "border-taupe-dark scale-105 shadow-soft"
                        : "border-border hover:border-taupe opacity-75 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={imgUrl}
                      alt={`صورة ${idx + 1}`}
                      className="w-full h-full object-cover rounded-xl"
                    />
                    <span className="absolute bottom-1 right-1 w-5 h-5 rounded-full bg-white/90 text-charcoal text-[10px] font-bold flex items-center justify-center shadow-xs">
                      {idx + 1}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Related Boxes Section ("بوكسات قريبة") matching the image */}
        {relatedBoxes.length > 0 && (
          <div className="pt-16 border-t border-border">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-h2 font-bold text-charcoal tracking-tight">
                بوكسات قريبة
              </h2>
              <Link
                href="/shop"
                className="text-small font-semibold text-taupe-dark hover:underline"
              >
                عرض كل البوكسات ↗
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedBoxes.map((relBox) => (
                <ProductCard
                  key={relBox.id}
                  id={relBox.id}
                  title={relBox.title}
                  subtitle={relBox.subtitle}
                  tag={relBox.tag}
                  tagVariant={relBox.tagVariant}
                  price={relBox.price}
                  originalPrice={relBox.originalPrice}
                  imageUrl={relBox.images[0]}
                  rating={5}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default SingleBoxPage;
