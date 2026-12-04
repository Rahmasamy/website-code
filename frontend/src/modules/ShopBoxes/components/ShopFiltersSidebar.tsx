"use client";

import React from "react";
import { FilterState } from "../types/shop.types";

interface ShopFiltersSidebarProps {
  filters: FilterState;
  onChange: (filters: FilterState) => void;
  onReset: () => void;
  totalBoxesCount: number;
}

export function ShopFiltersSidebar({
  filters,
  onChange,
  onReset,
}: ShopFiltersSidebarProps) {
  // Helpers to toggle array filters
  const toggleOccasion = (val: string) => {
    const exists = filters.occasions.includes(val);
    const updated = exists
      ? filters.occasions.filter((item) => item !== val)
      : [...filters.occasions, val];
    onChange({ ...filters, occasions: updated });
  };

  const toggleAgeRange = (val: string) => {
    const exists = filters.ageRanges.includes(val);
    const updated = exists
      ? filters.ageRanges.filter((item) => item !== val)
      : [...filters.ageRanges, val];
    onChange({ ...filters, ageRanges: updated });
  };

  const toggleBoxType = (val: string) => {
    const exists = filters.boxTypes.includes(val);
    const updated = exists
      ? filters.boxTypes.filter((item) => item !== val)
      : [...filters.boxTypes, val];
    onChange({ ...filters, boxTypes: updated });
  };

  const toggleTier = (val: string) => {
    const exists = filters.tiers.includes(val);
    const updated = exists
      ? filters.tiers.filter((item) => item !== val)
      : [...filters.tiers, val];
    onChange({ ...filters, tiers: updated });
  };

  const setPriceRange = (range: FilterState["priceRange"]) => {
    onChange({ ...filters, priceRange: filters.priceRange === range ? "all" : range });
  };

  return (
    <aside className="w-full bg-white rounded-2xl border border-border p-6 text-right shadow-soft space-y-6">
      {/* 1. المناسبة (Occasion) */}
      <div>
        <h4 className="text-body font-bold text-charcoal mb-3 pb-2 border-b border-border/60">
          المناسبة
        </h4>
        <div className="space-y-2.5">
          {[
            { id: "newborn", label: "هدية مولود" },
            { id: "baby-shower", label: "بيبي شاور" },
            { id: "new-mom", label: "الأم الجديدة" },
            { id: "daily", label: "أساسيات يومية" },
          ].map((item) => (
            <label
              key={item.id}
              className="flex items-center gap-3 cursor-pointer text-small text-charcoal hover:text-taupe-dark select-none"
            >
              <input
                type="checkbox"
                checked={filters.occasions.includes(item.id)}
                onChange={() => toggleOccasion(item.id)}
                className="w-4 h-4 rounded border-border text-taupe-dark focus:ring-taupe-dark focus:ring-offset-0 cursor-pointer accent-[#6F574C]"
              />
              <span>{item.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* 2. السعر (ج.م) (Price Range) */}
      <div>
        <h4 className="text-body font-bold text-charcoal mb-3 pb-2 border-b border-border/60">
          السعر (ج.م)
        </h4>
        <div className="flex flex-wrap gap-2">
          {[
            { id: "under-899", label: "حتى 899" },
            { id: "900-1999", label: "900 - 1,999" },
            { id: "above-2000", label: "+2,000" },
          ].map((item) => {
            const isSelected = filters.priceRange === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setPriceRange(item.id as FilterState["priceRange"])}
                className={`h-8 px-3 rounded-full text-caption font-semibold transition-all cursor-pointer ${
                  isSelected
                    ? "bg-taupe-dark text-white shadow-xs"
                    : "bg-cream text-charcoal border border-border hover:border-taupe"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. سن البيبي (Baby Age) */}
      <div>
        <h4 className="text-body font-bold text-charcoal mb-3 pb-2 border-b border-border/60">
          سن البيبي
        </h4>
        <div className="space-y-2.5">
          {[
            { id: "0-3m", label: "0 - 3 شهور" },
            { id: "3-12m", label: "3 - 12 شهر" },
            { id: "1-2y", label: "1 - 2 سنة" },
          ].map((item) => (
            <label
              key={item.id}
              className="flex items-center gap-3 cursor-pointer text-small text-charcoal hover:text-taupe-dark select-none"
            >
              <input
                type="checkbox"
                checked={filters.ageRanges.includes(item.id)}
                onChange={() => toggleAgeRange(item.id)}
                className="w-4 h-4 rounded border-border text-taupe-dark focus:ring-taupe-dark focus:ring-offset-0 cursor-pointer accent-[#6F574C]"
              />
              <span>{item.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* 4. نوع البوكس (Box Type) */}
      <div>
        <h4 className="text-body font-bold text-charcoal mb-3 pb-2 border-b border-border/60">
          نوع البوكس
        </h4>
        <div className="space-y-2.5">
          {[
            { id: "gift", label: "هدية" },
            { id: "essentials", label: "أساسيات" },
            { id: "mom", label: "للأم الجديدة" },
          ].map((item) => (
            <label
              key={item.id}
              className="flex items-center gap-3 cursor-pointer text-small text-charcoal hover:text-taupe-dark select-none"
            >
              <input
                type="checkbox"
                checked={filters.boxTypes.includes(item.id)}
                onChange={() => toggleBoxType(item.id)}
                className="w-4 h-4 rounded border-border text-taupe-dark focus:ring-taupe-dark focus:ring-offset-0 cursor-pointer accent-[#6F574C]"
              />
              <span>{item.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* 5. المستوى (Level / Tier) */}
      <div>
        <h4 className="text-body font-bold text-charcoal mb-3 pb-2 border-b border-border/60">
          المستوى
        </h4>
        <div className="space-y-2.5">
          {[
            { id: "premium", label: "بريميوم (ماركات معروفة)" },
            { id: "economy", label: "اقتصادي / مختار" },
          ].map((item) => (
            <label
              key={item.id}
              className="flex items-center gap-3 cursor-pointer text-small text-charcoal hover:text-taupe-dark select-none"
            >
              <input
                type="checkbox"
                checked={filters.tiers.includes(item.id)}
                onChange={() => toggleTier(item.id)}
                className="w-4 h-4 rounded border-border text-taupe-dark focus:ring-taupe-dark focus:ring-offset-0 cursor-pointer accent-[#6F574C]"
              />
              <span>{item.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* 6. مسح الفلاتر (Reset Action) */}
      <div className="pt-4 border-t border-border/80">
        <button
          type="button"
          onClick={onReset}
          className="text-small font-semibold text-text-muted hover:text-error transition-colors w-full text-center py-1 cursor-pointer"
        >
          مسح الفلاتر
        </button>
      </div>
    </aside>
  );
}

export default ShopFiltersSidebar;
