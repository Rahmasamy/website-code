"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Input } from "@/shared/components/common/Input/Input";
import { Button } from "@/shared/components/common/Buttons/Button";
import { MailIcon, ArrowRightIcon } from "@/shared/components/icons/Icons";
import { AuthSplitLayout } from "./AuthSplitLayout";
import { RegisterProgress } from "./RegisterProgress";

interface ForgotPasswordFormProps {
  showTopBar?: boolean;
}

export function ForgotPasswordForm({
  showTopBar = true,
}: ForgotPasswordFormProps) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const routes = {
    login: "/login",
    otp: "/verify-otp",
          };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      setError("من فضلك أدخلي بريد إلكتروني صحيح لإرسال رمز التحقق");
      return;
    }

    setError("");
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      router.push(
        `${routes.otp}?flow=reset&email=${encodeURIComponent(email)}`
      );
    }, 900);
  };

  return (
    <AuthSplitLayout
      showTopBar={showTopBar}
      badgeText="استعادة الحساب عبر OTP"
      title="إرسال رمز التحقق"
      subtitle="أدخلي بريدك الإلكتروني وسنرسل لكِ رمز تحقق مكون من 6 أرقام لتعيين كلمة مرور جديدة."
      visualTitle="حسابكِ في أمان تام"
      visualSubtitle="خطوات بسيطة وسريعة لاستعادة حسابك ومتابعة هداياكِ وبوكساتكِ المفضلة."
      imageUrl="/images/auth-otp-visual.jpg"
    >
      <RegisterProgress currentStep={1} />

      <form onSubmit={handleSubmit} className="space-y-5">
        <Input
          label="البريد الإلكتروني المسجّل"
          type="email"
          dir="ltr"
          className="text-right"
          placeholder="name@example.com"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (error) setError("");
          }}
          error={error}
          helperText="سيصلك كود التحقق (OTP) على هذا البريد خلال ثوانٍ"
          icon={<MailIcon size={18} />}
          iconPosition="right"
        />

        <div className="pt-2">
          <Button
            type="submit"
            variant="primary"
            size="lg"
            fullWidth
            isLoading={isLoading}
          >
            إرسال رمز التحقق (OTP)
          </Button>
        </div>

        <div className="pt-2 text-center">
          <Link
            href={routes.login}
            className="inline-flex items-center gap-1.5 text-small font-semibold text-taupe-dark hover:underline"
          >
            <ArrowRightIcon size={16} />
            <span>العودة لتسجيل الدخول</span>
          </Link>
        </div>
      </form>
    </AuthSplitLayout>
  );
}

export default ForgotPasswordForm;
