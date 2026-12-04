export interface ShopBoxItem {
  id: string;
  title: string;
  subtitle: string;
  tag: string;
  tagVariant: "sage" | "rose" | "taupe" | "cream" | "primary";
  price: number;
  originalPrice?: number;
  imageUrl: string;
  occasions: string[]; // e.g. ["newborn", "baby-shower"]
  ageRanges: string[]; // e.g. ["0-3m", "3-12m"]
  boxType: "gift" | "essentials" | "mom";
  tier: "premium" | "economy";
  rating: number;
}

export interface FilterState {
  occasions: string[];
  priceRange: "all" | "under-899" | "900-1999" | "above-2000";
  ageRanges: string[];
  boxTypes: string[];
  tiers: string[];
}

export type SortOption =
  | "recommended"
  | "price-low"
  | "price-high"
  | "rating"
  | "newest";
