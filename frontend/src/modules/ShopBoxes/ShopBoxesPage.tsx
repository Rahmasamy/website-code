"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { ProductCard } from "@/shared/components/common/Cards/ProductCard";
import { ChevronDownIcon, CloseIcon } from "@/shared/components/icons/Icons";
import { ShopFiltersSidebar } from "./components/ShopFiltersSidebar";
import { ShopEmptyState } from "./components/ShopEmptyState";
import { ShopBoxItem, FilterState, SortOption } from "./types/shop.types";

const initialBoxes: ShopBoxItem[] = [
  {
    id: "mini-gift",
    title: "ميني جيفت",
    subtitle: "بوكس هدية صغير ولطيف للزيارات السريعة ولمسات التهنئة الخفيفة.",
    tag: "بوكس صغير",
    tagVariant: "rose",
    price: 599,
    imageUrl: "/images/baby-essentials-flatlay.jpg",
    occasions: ["newborn", "daily"],
    ageRanges: ["0-3m"],
    boxType: "gift",
    tier: "economy",
    rating: 5,
  },
  {
    id: "essential-box",
    title: "إيسنشيال بوكس",
    subtitle: "أساسيات يومية للأسابيع الأولى: قطن 100% طبيعي مع لعبة شخشيخة.",
    tag: "بوكس أساسي",
    tagVariant: "sage",
    price: 899,
    originalPrice: 1050,
    imageUrl: "/images/hero-box.jpg",
    occasions: ["newborn", "baby-shower", "daily"],
    ageRanges: ["0-3m", "3-12m"],
    boxType: "essentials",
    tier: "economy",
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
    occasions: ["newborn", "baby-shower"],
    ageRanges: ["0-3m", "3-12m", "1-2y"],
    boxType: "gift",
    tier: "premium",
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
    occasions: ["new-mom", "baby-shower"],
    ageRanges: ["0-3m"],
    boxType: "mom",
    tier: "premium",
    rating: 5,
  },
  {
    id: "deluxe-box",
    title: "ديلوكس بوكس",
    subtitle: "تشكيلة أوسع وتغليف مميز مع بطانية ناعمة وتطريز فاخر.",
    tag: "ديلوكس",
    tagVariant: "taupe",
    price: 1999,
    originalPrice: 2300,
    imageUrl: "/images/luxury-ribbon-packaging.jpg",
    occasions: ["newborn", "baby-shower"],
    ageRanges: ["0-3m", "3-12m"],
    boxType: "gift",
    tier: "premium",
    rating: 5,
  },
  {
    id: "premium-box",
    title: "بريميوم بوكس",
    subtitle: "المجموعة الأرقى بمنتجات ماركات عالمية موثوقة في صندوق خشبي محفور.",
    tag: "بريميوم",
    tagVariant: "sage",
    price: 2999,
    originalPrice: 3400,
    imageUrl: "/images/stacked-boxes-lifestyle.jpg",
    occasions: ["newborn", "baby-shower", "new-mom"],
    ageRanges: ["0-3m", "3-12m", "1-2y"],
    boxType: "gift",
    tier: "premium",
    rating: 5,
  },
];

const defaultFilters: FilterState = {
  occasions: [],
  priceRange: "all",
  ageRanges: [],
  boxTypes: [],
  tiers: [],
};

export function ShopBoxesPage() {
  const [filters, setFilters] = useState<FilterState>(defaultFilters);
  const [sortBy, setSortBy] = useState<SortOption>("recommended");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [showDesignStates, setShowDesignStates] = useState(false);

  // Filter and sort items dynamically
  const filteredBoxes = useMemo(() => {
    return initialBoxes
      .filter((box) => {
        // Filter: Occasion
        if (
          filters.occasions.length > 0 &&
          !box.occasions.some((occ) => filters.occasions.includes(occ))
        ) {
          return false;
        }

        // Filter: Price Range
        if (filters.priceRange === "under-899" && box.price > 899) {
          return false;
        }
        if (
          filters.priceRange === "900-1999" &&
          (box.price < 900 || box.price > 1999)
        ) {
          return false;
        }
        if (filters.priceRange === "above-2000" && box.price < 2000) {
          return false;
        }

        // Filter: Age Ranges
        if (
          filters.ageRanges.length > 0 &&
          !box.ageRanges.some((age) => filters.ageRanges.includes(age))
        ) {
          return false;
        }

        // Filter: Box Types
        if (
          filters.boxTypes.length > 0 &&
          !filters.boxTypes.includes(box.boxType)
        ) {
          return false;
        }

        // Filter: Tiers
        if (filters.tiers.length > 0 && !filters.tiers.includes(box.tier)) {
          return false;
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === "price-low") return a.price - b.price;
        if (sortBy === "price-high") return b.price - a.price;
        if (sortBy === "rating") return b.rating - a.rating;
        return 0; // recommended / default
      });
  }, [filters, sortBy]);

  const activeFiltersCount =
    filters.occasions.length +
    filters.ageRanges.length +
    filters.boxTypes.length +
    filters.tiers.length +
    (filters.priceRange !== "all" ? 1 : 0);

  const resetFilters = () => setFilters(defaultFilters);

  return (
    <div className="py-8 md:py-12 bg-cream/30 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 xl:px-20">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-caption text-text-muted mb-4 select-none">
          <Link href="/" className="hover:text-taupe-dark transition-colors">
            الرئيسية
          </Link>
          <span>/</span>
          <span className="font-semibold text-charcoal">تسوقي البوكسات</span>
        </nav>

        {/* Header Title & Subtitle */}
        <div className="mb-8 text-right">
          <h1 className="text-3xl sm:text-4xl md:text-display font-extrabold text-charcoal tracking-tight mb-3">
            تسوقي البوكسات
          </h1>
          <p className="text-body text-text-muted max-w-2xl font-normal leading-relaxed">
            اختاري البوكس المناسب حسب المناسبة، سن البيبي، أو الميزانية، كل بوكس
            بمحتوياته واضحة وتغليفه الفاخر جاهز للإهداء.
          </p>
        </div>

        {/* Toolbar: Counter, Sort & Mobile Filters Trigger */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-border">
          {/* Result Counter */}
          <div className="text-body font-bold text-charcoal">
            <span>{filteredBoxes.length}</span> بوكسات
          </div>

          {/* Sort Dropdown & Mobile Filter Button */}
          <div className="flex items-center gap-3">
            {/* Mobile Filter Button */}
            <button
              onClick={() => setMobileFiltersOpen(true)}
              className="lg:hidden inline-flex items-center gap-2 h-10 px-4 rounded-full bg-white border border-border text-small font-semibold text-charcoal hover:border-taupe-dark"
            >
              <span>تصفية</span>
              {activeFiltersCount > 0 && (
                <span className="w-5 h-5 rounded-full bg-taupe-dark text-white text-[11px] flex items-center justify-center font-bold">
                  {activeFiltersCount}
                </span>
              )}
            </button>

            {/* Sort Select Dropdown */}
            <div className="relative inline-flex items-center">
              <label htmlFor="sort-select" className="sr-only">الترتيب</label>
              <select
                id="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="h-10 pr-4 pl-9 rounded-full bg-white border border-border text-small font-medium text-charcoal focus:outline-none focus:ring-2 focus:ring-taupe-dark appearance-none cursor-pointer"
              >
                <option value="recommended">الترتيب: الأكثر مناسبة</option>
                <option value="price-low">السعر: من الأقل للأعلى</option>
                <option value="price-high">السعر: من الأعلى للأقل</option>
                <option value="rating">الأعلى تقييماً</option>
              </select>
              <div className="absolute left-3.5 pointer-events-none text-text-muted">
                <ChevronDownIcon size={16} />
              </div>
            </div>
          </div>
        </div>

        {/* Active Filter Chips / Pills (if any) */}
        {activeFiltersCount > 0 && (
          <div className="flex flex-wrap items-center gap-2 mb-6">
            <span className="text-caption text-text-muted font-medium ml-1">
              الفلاتر المطبقة:
            </span>
            {filters.occasions.map((occ) => (
              <span
                key={occ}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-light text-taupe-dark text-caption font-semibold"
              >
                {occ === "newborn"
                  ? "هدية مولود"
                  : occ === "baby-shower"
                  ? "بيبي شاور"
                  : occ === "new-mom"
                  ? "الأم الجديدة"
                  : "أساسيات يومية"}
                <button
                  onClick={() =>
                    setFilters({
                      ...filters,
                      occasions: filters.occasions.filter((o) => o !== occ),
                    })
                  }
                  className="hover:opacity-75"
                >
                  ✕
                </button>
              </span>
            ))}
            {filters.priceRange !== "all" && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sage-light text-sage-dark text-caption font-semibold">
                السعر: {filters.priceRange}
                <button
                  onClick={() => setFilters({ ...filters, priceRange: "all" })}
                  className="hover:opacity-75"
                >
                  ✕
                </button>
              </span>
            )}
            <button
              onClick={resetFilters}
              className="text-caption text-error font-medium hover:underline mr-2"
            >
              مسح الكل
            </button>
          </div>
        )}

        {/* Main Content Layout: Right Sidebar (RTL) + Left Product Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Desktop Filters Sidebar (Right side in RTL) */}
          <div className="hidden lg:block lg:col-span-3 sticky top-28">
            <ShopFiltersSidebar
              filters={filters}
              onChange={setFilters}
              onReset={resetFilters}
              totalBoxesCount={filteredBoxes.length}
            />
          </div>

          {/* Product Cards Grid (Left side in RTL) */}
          <div className="lg:col-span-9">
            {filteredBoxes.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredBoxes.map((box) => (
                  <ProductCard
                    key={box.id}
                    id={box.id}
                    title={box.title}
                    subtitle={box.subtitle}
                    tag={box.tag}
                    tagVariant={box.tagVariant}
                    price={box.price}
                    originalPrice={box.originalPrice}
                    imageUrl={box.imageUrl}
                    rating={box.rating}
                    onSelect={() =>
                      alert(`تم اختيار ${box.title} لإضافته إلى السلة`)
                    }
                  />
                ))}
              </div>
            ) : (
              <ShopEmptyState onResetFilters={resetFilters} />
            )}
          </div>
        </div>

        {/* Mobile Filter Drawer / Modal */}
        {mobileFiltersOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            {/* Backdrop */}
            <div
              className="fixed inset-0 bg-charcoal/50 backdrop-blur-xs transition-opacity"
              onClick={() => setMobileFiltersOpen(false)}
            />

            {/* Sidebar Slide-in */}
            <div className="relative mr-auto w-full max-w-xs bg-cream h-full shadow-2xl p-6 overflow-y-auto z-10 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-border mb-6">
                  <h3 className="text-h3 font-bold text-charcoal">تصفية البوكسات</h3>
                  <button
                    onClick={() => setMobileFiltersOpen(false)}
                    className="p-1 rounded-full text-charcoal hover:bg-white"
                  >
                    <CloseIcon size={20} />
                  </button>
                </div>

                <ShopFiltersSidebar
                  filters={filters}
                  onChange={setFilters}
                  onReset={resetFilters}
                  totalBoxesCount={filteredBoxes.length}
                />
              </div>

              <div className="pt-6 border-t border-border mt-6">
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(false)}
                  className="w-full h-11 rounded-full bg-taupe-dark text-white font-semibold text-small shadow-soft"
                >
                  عرض النتائج ({filteredBoxes.length})
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Toggle Design States Showcase matching attached design sheet */}
        <div className="mt-20 pt-10 border-t border-border/80">
          <div className="flex items-center justify-between mb-6">
            <h4 className="text-small font-bold text-text-muted">
              حالات الصفحة للتصميم (Design States Preview)
            </h4>
            <button
              onClick={() => setShowDesignStates(!showDesignStates)}
              className="text-caption font-semibold text-taupe-dark hover:underline"
            >
              {showDesignStates ? "إخفاء الحالات" : "عرض حالات التصميم"}
            </button>
          </div>

          {showDesignStates && (
            <div className="space-y-8 animate-in fade-in duration-300">
              {/* Empty state preview */}
              <div>
                <span className="text-caption font-semibold text-text-muted block mb-2">
                  1. حالة عدم وجود نتائج (Empty State):
                </span>
                <ShopEmptyState onResetFilters={resetFilters} />
              </div>

              {/* Skeleton loading preview */}
              <div>
                <span className="text-caption font-semibold text-text-muted block mb-2">
                  2. حالة التحميل (Skeleton Loading):
                </span>
                <div className="bg-white rounded-2xl border border-border p-6 max-w-sm mx-auto animate-pulse">
                  <div className="w-full aspect-[4/3] bg-cream rounded-xl mb-4" />
                  <div className="h-4 bg-cream rounded w-3/4 mb-2" />
                  <div className="h-3 bg-cream rounded w-1/2 mb-4" />
                  <div className="flex justify-between items-center pt-3 border-t border-border">
                    <div className="h-5 bg-cream rounded w-16" />
                    <div className="h-8 bg-cream rounded-full w-20" />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ShopBoxesPage;
