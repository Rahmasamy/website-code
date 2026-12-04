import React from "react";
import type { Metadata } from "next";
import { RegisterForm } from "@/modules/auth/components/RegisterForm";

export const metadata: Metadata = {
  title: "إنشاء حساب جديد | دفا DAFA",
  description: "أنشئي حسابك الجديد في دفا وانضمي لعائلة الأمهات.",
};

export default function RegisterPage() {
  return <RegisterForm showTopBar={true} routeStyle="standalone" />;
}
