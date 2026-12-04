import React from "react";
import { OrderSuccessPage } from "@/modules/OrderSuccess/OrderSuccessPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "تم استلام طلبك | دفا DAFA",
  description: "تم تأكيد طلبك بنجاح من براند دفا، سنتواصل معكِ لتأكيد موعد التسليم.",
};

export default function OrderSuccessRoute() {
  return <OrderSuccessPage />;
}
