import React from "react";
import type { Metadata } from "next";
import { ForgotPasswordForm } from "@/modules/auth/components/ForgotPasswordForm";

export const metadata: Metadata = {
  title: "إرسال رمز التحقق | دفا DAFA",
  description: "أدخلي بريدك الإلكتروني لإرسال رمز التحقق واستعادة حسابك في دفا.",
};

export default function ForgotPasswordPage() {
  return <ForgotPasswordForm showTopBar={true} routeStyle="standalone" />;
}
