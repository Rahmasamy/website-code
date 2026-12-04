import React from "react";
import type { Metadata } from "next";
import { LoginForm } from "@/modules/auth/components/LoginForm";

export const metadata: Metadata = {
  title: "تسجيل الدخول | دفا DAFA",
  description: "سجّلي دخولك إلى حسابك في دفا لمتابعة طلباتك ومفضلتك.",
};

export default function LoginPage() {
  return <LoginForm showTopBar={true} routeStyle="standalone" />;
}
