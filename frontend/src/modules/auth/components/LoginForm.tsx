"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Input } from "@/shared/components/common/Input/Input";
import { Button } from "@/shared/components/common/Buttons/Button";
import { MailIcon, LockIcon, EyeIcon, EyeOffIcon } from "@/shared/components/icons/Icons";
import { isApiError } from "@/shared/types/api-error";
import { getErrorMessage, getFieldErrors } from "@/shared/lib/utils/Error/get-error-message";
import { getSafeRedirect, NEXT_PARAM } from "@/shared/lib/utils/Auth/auth-session";
import { AuthSplitLayout } from "./AuthSplitLayout";
import { AuthFormError } from "./AuthFormError";
import { useLogin } from "../hooks/useLogin";
import { useResendVerification } from "../hooks/useVerifyOtp";
import { AUTH_ROUTES, verifyOtpUrl } from "../config/api.config";

interface LoginFormProps {
  showTopBar?: boolean;
}

type LoginField = "email" | "password";

export function LoginForm({ showTopBar = true }: LoginFormProps) {
  const router = useRouter();
  const login = useLogin();
  const resendVerification = useResendVerification();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<LoginField, string>>>({});
  const [formError, setFormError] = useState<string | null>(null);

  const clearFieldError = (field: LoginField) => {
    if (fieldErrors[field]) setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Partial<Record<LoginField, string>> = {};
    if (!email.trim() || !email.includes("@")) {
      nextErrors.email = "من فضلك أدخلي بريد إلكتروني صحيح";
    }
    if (!password) {
      nextErrors.password = "من فضلك أدخلي كلمة المرور";
    }
    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      return;
    }

    setFieldErrors({});
    setFormError(null);
    const trimmedEmail = email.trim();
    login.mutate(
      { email: trimmedEmail, password },
      {
        onSuccess: () => {
          const next = new URLSearchParams(window.location.search).get(NEXT_PARAM);
          router.replace(getSafeRedirect(next, AUTH_ROUTES.AFTER_SIGN_IN));
        },
        onError: (error) => {
          if (isApiError(error) && error.code === "EMAIL_NOT_VERIFIED") {
            // Send a fresh code and continue on the verification page.
            resendVerification.mutate({ email: trimmedEmail });
            router.push(verifyOtpUrl("register", trimmedEmail));
            return;
          }
          setFieldErrors(getFieldErrors(error));
          setFormError(getErrorMessage(error));
        },
      },
    );
  };

  return (
    <AuthSplitLayout
      showTopBar={showTopBar}
      badgeText="أهلاً بكِ من جديد"
      title="تسجيل الدخول"
      subtitle="سجّلي دخولك لمتابعة طلباتك، حفظ بوكساتك المفضلة، وإدارة عناوين التوصيل بسهولة."
      visualTitle="كل بوكس من دفا يُجهّز بحب وعناية"
      visualSubtitle="تابعي حالة طلبك خطوة بخطوة واحفظي هداياكِ المفضلة للمناسبات القادمة."
    >
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <AuthFormError message={formError} />

        <Input
          label="البريد الإلكتروني"
          type="email"
          dir="ltr"
          className="text-right"
          placeholder="name@example.com"
          autoComplete="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            clearFieldError("email");
          }}
          error={fieldErrors.email}
          icon={<MailIcon size={18} />}
          iconPosition="right"
        />

        {/* Password Field with Eye Toggle */}
        <div className="relative">
          <Input
            label="كلمة المرور"
            type={showPassword ? "text" : "password"}
            placeholder="••••••••"
            autoComplete="current-password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              clearFieldError("password");
            }}
            error={fieldErrors.password}
            icon={<LockIcon size={18} />}
            iconPosition="right"
            className="pl-11"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            aria-label={showPassword ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"}
            className="absolute left-3.5 top-[34px] text-text-muted hover:text-taupe-dark transition-colors p-1 cursor-pointer"
          >
            {showPassword ? <EyeOffIcon size={18} /> : <EyeIcon size={18} />}
          </button>
        </div>

        {/* Forgot Password */}
        <div className="flex items-center justify-end pt-1">
          <Link
            href={AUTH_ROUTES.FORGOT_PASSWORD}
            className="text-small font-semibold text-taupe-dark hover:underline"
          >
            نسيتِ كلمة المرور؟
          </Link>
        </div>

        {/* Submit CTA */}
        <div className="pt-2">
          <Button type="submit" variant="primary" size="lg" fullWidth isLoading={login.isPending}>
            تسجيل الدخول
          </Button>
        </div>

        {/* Register Redirect */}
        <p className="text-center text-small text-text-muted pt-3">
          ليس لديكِ حساب بعد؟{" "}
          <Link href={AUTH_ROUTES.REGISTER} className="font-bold text-taupe-dark hover:underline">
            أنشئي حساباً جديداً
          </Link>
        </p>
      </form>
    </AuthSplitLayout>
  );
}

export default LoginForm;
