import React from "react";
import { ShopBoxesPage } from "@/modules/ShopBoxes/ShopBoxesPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "تسوقي حسب المناسبة | دفا DAFA",
  description:
    "مجموعات بوكسات دفا المتكاملة المصنفة حسب المناسبات: هدايا المواليد، بيبي شاور، والأم الجديدة.",
};

export default function OccasionsPage() {
  return <ShopBoxesPage />;
}
