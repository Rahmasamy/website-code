"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Input } from "@/shared/components/common/Input/Input";
import { Button } from "@/shared/components/common/Buttons/Button";
import { MailIcon, ArrowRightIcon } from "@/shared/components/icons/Icons";
import { getErrorMessage, getFieldErrors } from "@/shared/lib/utils/Error/get-error-message";
import { AuthSplitLayout } from "./AuthSplitLayout";
import { RegisterProgress } from "./RegisterProgress";
import { AuthFormError } from "./AuthFormError";
import { useForgetPassword } from "../hooks/useForgetPassword";
import { AUTH_ROUTES, verifyOtpUrl } from "../config/api.config";

interface ForgotPasswordFormProps {
  showTopBar?: boolean;
}

export function ForgotPasswordForm({ showTopBar = true }: ForgotPasswordFormProps) {
  const router = useRouter();
  const requestPasswordReset = useForgetPassword();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [formError, setFormError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    if (!trimmedEmail || !trimmedEmail.includes("@")) {
      setError("من فضلك أدخلي بريد إلكتروني صحيح لإرسال رمز التحقق");
      return;
    }

    setError("");
    setFormError(null);
    // The backend answers the same way whether or not the email is registered (no account enumeration).
    requestPasswordReset.mutate(
      { email: trimmedEmail },
      {
        onSuccess: () => router.push(verifyOtpUrl("reset", trimmedEmail)),
        onError: (err) => {
          setError(getFieldErrors(err).email ?? "");
          setFormError(getErrorMessage(err));
        },
      },
    );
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

      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
        <AuthFormError message={formError} />

        <Input
          label="البريد الإلكتروني المسجّل"
          type="email"
          dir="ltr"
          className="text-right"
          placeholder="name@example.com"
          autoComplete="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (error) setError("");
          }}
          error={error}
          helperText="لو البريد مسجّل لدينا، هيوصلك كود التحقق (OTP) خلال ثوانٍ"
          icon={<MailIcon size={18} />}
          iconPosition="right"
        />

        <div className="pt-2">
          <Button type="submit" variant="primary" size="lg" fullWidth isLoading={requestPasswordReset.isPending}>
            إرسال رمز التحقق (OTP)
          </Button>
        </div>

        <div className="pt-2 text-center">
          <Link
            href={AUTH_ROUTES.LOGIN}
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
