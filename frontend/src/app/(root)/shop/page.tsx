import React from "react";
import { ShopBoxesPage } from "@/modules/ShopBoxes/ShopBoxesPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "تسوقي البوكسات | دفا DAFA",
  description:
    "اختاري البوكس المناسب حسب المناسبة، سن البيبي، أو الميزانية، كل بوكس بمحتوياته واضحة وتغليفه الفاخر جاهز للإهداء.",
};

export default function ShopPage() {
  return <ShopBoxesPage />;
}
