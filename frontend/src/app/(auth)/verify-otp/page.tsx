import React from "react";
import type { Metadata } from "next";
import { VerifyOtpForm } from "@/modules/auth/components/VerifyOtpForm";

export const metadata: Metadata = {
  title: "تأكيد رمز التحقق (OTP) | دفا DAFA",
  description: "أدخلي رمز التحقق المرسل إلى بريدك الإلكتروني للمتابعة.",
};

export default function VerifyOtpPage() {
  return <VerifyOtpForm showTopBar={true} routeStyle="standalone" />;
}
