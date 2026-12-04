import React from "react";
import { CartPage } from "@/modules/Cart/CartPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "سلة التسوق | دفا DAFA",
  description: "راجعي محتويات سلتك من بوكسات دفا، أضيفي كود الخصم وأكملي طلبك.",
};

export default function CartRoute() {
  return <CartPage />;
}
