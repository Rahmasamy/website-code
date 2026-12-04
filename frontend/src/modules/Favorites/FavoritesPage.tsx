"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Badge } from "@/shared/components/common/Badges/Badge";
import { Button } from "@/shared/components/common/Buttons/Button";
import { HeartIcon, CartIcon, StarIcon, TrashIcon } from "@/shared/components/icons/Icons";

interface FavoriteBox {
  id: string;
  title: string;
  subtitle: string;
  tag: string;
  tagVariant: "sage" | "rose" | "taupe";
  price: number;
  originalPrice?: number;
  imageUrl: string;
  rating: number;
}

const initialFavorites: FavoriteBox[] = [
  {
    id: "essential-box",
    title: "إيسنشيال بوكس",
    subtitle: "أساسيات يومية للأسابيع الأولى: قطن 100% طبيعي مع لعبة شخشيخة.",
    tag: "بوكس أساسي",
    tagVariant: "sage",
    price: 899,
    originalPrice: 1050,
    imageUrl: "/images/hero-box.jpg",
    rating: 5,
  },
  {
    id: "new-mom-box",
    title: "بوكس الأم الجديدة",
    subtitle: "عناية ودلال للأم بعد الولادة مع منتجات استرخاء وراحة متكاملة.",
    tag: "للأم الجديدة",
    tagVariant: "rose",
    price: 1499,
    originalPrice: 1750,
    imageUrl: "/images/mom-pamper-box.jpg",
    rating: 5,
  },
  {
    id: "classic-box",
    title: "كلاسيك بوكس",
    subtitle: "اختيار متوازن وأنيق للإهداء، يشمل مستلزمات البيبي وتغليف فاخر.",
    tag: "بوكس كلاسيك",
    tagVariant: "taupe",
    price: 1299,
    originalPrice: 1450,
    imageUrl: "/images/stacked-boxes-lifestyle.jpg",
    rating: 5,
  },
];

export function FavoritesPage() {
  const [favorites, setFavorites] = useState<FavoriteBox[]>(initialFavorites);
  const [addedIds, setAddedIds] = useState<string[]>([]);

  const removeFavorite = (id: string) => {
    setFavorites((prev) => prev.filter((item) => item.id !== id));
  };

  const addToCart = (id: string) => {
    if (!addedIds.includes(id)) {
      setAddedIds((prev) => [...prev, id]);
    }
  };

  return (
    <div className="py-8 md:py-14 bg-cream/30 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 xl:px-20">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-caption text-text-muted mb-6 select-none">
          <Link href="/" className="hover:text-taupe-dark transition-colors">
            الرئيسية
          </Link>
          <span>/</span>
          <span className="font-semibold text-charcoal">المفضلة</span>
        </nav>

        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 mb-8 border-b border-border text-right">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-3xl sm:text-4xl font-extrabold text-charcoal tracking-tight">
                قائمة المفضلة
              </h1>
              <Badge variant="rose" size="md">
                {favorites.length} بوكسات
              </Badge>
            </div>
            <p className="text-body text-text-muted">
              احتفظي بالبوكسات التي أعجبتك لتجهيزها أو إرسالها كهدية في الوقت المناسب.
            </p>
          </div>

          {favorites.length > 0 && (
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setFavorites([])}
                className="text-small font-semibold text-text-muted hover:text-error transition-colors cursor-pointer"
              >
                مسح القائمة
              </button>
              <Link href="/cart">
                <Button variant="outline" size="sm" icon={<CartIcon size={16} />}>
                  عرض السلة
                </Button>
              </Link>
            </div>
          )}
        </div>

        {/* Favorites Grid or Empty State */}
        {favorites.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {favorites.map((box) => {
              const isAdded = addedIds.includes(box.id);
              return (
                <div
                  key={box.id}
                  className="group flex flex-col bg-white rounded-2xl border border-border p-4 transition-all duration-300 hover:shadow-card hover:-translate-y-1 text-right"
                >
                  {/* Image Preview + Remove Heart Button */}
                  <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden border border-border bg-cream/40">
                    <Link href={`/shop/${box.id}`} className="block w-full h-full">
                      <img
                        src={box.imageUrl}
                        alt={box.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </Link>

                    <div className="absolute top-3 right-3 z-10 pointer-events-none">
                      <Badge variant={box.tagVariant} size="sm">
                        {box.tag}
                      </Badge>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeFavorite(box.id)}
                      aria-label="إزالة من المفضلة"
                      title="إزالة من المفضلة"
                      className="absolute top-3 left-3 z-10 w-9 h-9 rounded-full bg-white/95 backdrop-blur-sm border border-border text-error flex items-center justify-center shadow-xs hover:bg-rose-light transition-colors cursor-pointer"
                    >
                      <HeartIcon size={17} className="fill-current" />
                    </button>
                  </div>

                  {/* Content */}
                  <div className="flex flex-col flex-1 pt-4">
                    <div className="flex items-center gap-1 mb-1.5 text-taupe">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <StarIcon
                          key={i}
                          size={14}
                          filled={i < box.rating}
                          className="text-taupe"
                        />
                      ))}
                      <span className="text-caption text-text-muted mr-1">(5.0)</span>
                    </div>

                    <Link href={`/shop/${box.id}`}>
                      <h3 className="text-h3 font-bold text-charcoal group-hover:text-taupe-dark transition-colors mb-1">
                        {box.title}
                      </h3>
                    </Link>

                    <p className="text-small text-text-muted line-clamp-2 leading-relaxed mb-4 flex-1">
                      {box.subtitle}
                    </p>

                    <div className="flex items-center justify-between pt-3 border-t border-border mb-4">
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-h3 font-extrabold text-charcoal">
                          {box.price}
                        </span>
                        <span className="text-caption text-text-muted font-medium">
                          ج.م
                        </span>
                        {box.originalPrice && (
                          <span className="text-caption text-text-muted/60 line-through mr-1">
                            {box.originalPrice} ج.م
                          </span>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => removeFavorite(box.id)}
                        className="inline-flex items-center gap-1 text-caption font-medium text-text-muted hover:text-error transition-colors cursor-pointer"
                      >
                        <TrashIcon size={14} />
                        <span>حذف</span>
                      </button>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2.5">
                      <Button
                        variant={isAdded ? "sage" : "primary"}
                        size="sm"
                        fullWidth
                        onClick={() => addToCart(box.id)}
                      >
                        {isAdded ? "تمت الإضافة للسلة" : "أضيفي للسلة"}
                      </Button>
                      <Link href={`/shop/${box.id}`} className="flex-shrink-0">
                        <Button variant="outline" size="sm">
                          التفاصيل
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          /* Empty State */
          <div className="bg-white rounded-3xl border border-border p-10 sm:p-14 text-center max-w-lg mx-auto shadow-soft my-8">
            <div className="w-16 h-16 rounded-full bg-rose-light text-taupe-dark flex items-center justify-center mx-auto mb-4">
              <HeartIcon size={28} />
            </div>
            <h2 className="text-h3 font-bold text-charcoal mb-2">
              قائمة المفضلة فارغة حالياً
            </h2>
            <p className="text-small text-text-muted leading-relaxed mb-6">
              اضغطي على أيقونة القلب بجانب أي بوكس يعجبك لحفظه والرجوع إليه لاحقاً بسهولة.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/shop">
                <Button variant="primary" size="md">
                  تصفحي بوكسات دفا
                </Button>
              </Link>
              <button
                type="button"
                onClick={() => setFavorites(initialFavorites)}
                className="h-11 px-5 rounded-full border border-border text-small font-semibold text-charcoal hover:border-taupe-dark transition-colors cursor-pointer"
              >
                إعادة عرض البوكسات المقترحة
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default FavoritesPage;
