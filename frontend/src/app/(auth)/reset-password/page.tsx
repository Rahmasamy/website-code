import React from "react";
import type { Metadata } from "next";
import { ResetPasswordForm } from "@/modules/auth/components/ResetPasswordForm";

export const metadata: Metadata = {
  title: "تعيين كلمة مرور جديدة | دفا DAFA",
  description: "أدخلي كلمة المرور الجديدة لتأمين حسابك في دفا.",
};

export default function ResetPasswordPage() {
  return <ResetPasswordForm showTopBar={true} routeStyle="standalone" />;
}
