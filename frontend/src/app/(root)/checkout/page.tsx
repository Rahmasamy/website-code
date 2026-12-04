import React from "react";
import { CheckoutPage } from "@/modules/Checkout/CheckoutPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "إتمام الطلب | دفا DAFA",
  description: "أدخلي بيانات التوصيل وكارت الإهداء لتأكيد طلبك من دفا.",
};

export default function CheckoutRoute() {
  return <CheckoutPage />;
}
