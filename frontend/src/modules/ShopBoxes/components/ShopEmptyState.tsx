import React from "react";
import { Button } from "@/shared/components/common/Buttons/Button";

interface ShopEmptyStateProps {
  onResetFilters: () => void;
}

export function ShopEmptyState({ onResetFilters }: ShopEmptyStateProps) {
  return (
    <div className="bg-white rounded-2xl border border-border p-8 sm:p-12 text-center flex flex-col items-center justify-center max-w-xl mx-auto shadow-soft my-8">
      {/* Soft icon placeholder */}
      <div className="w-16 h-16 rounded-full bg-cream flex items-center justify-center text-taupe-dark mb-4 text-2xl">
        🔍
      </div>

      <h3 className="text-h3 font-bold text-charcoal mb-2">
        مفيش نتائج بالفلاتر دي
      </h3>

      <p className="text-small text-text-muted mb-6">
        جربي تقللي الفلاتر أو شوفي كل البوكسات المتوفرة
      </p>

      <Button
        variant="outline"
        size="md"
        onClick={onResetFilters}
        className="border-taupe text-taupe-dark hover:bg-taupe-dark hover:text-white"
      >
        مسح الفلاتر
      </Button>
    </div>
  );
}

export default ShopEmptyState;
