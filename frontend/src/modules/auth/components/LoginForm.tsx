"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Input } from "@/shared/components/common/Input/Input";
import { Button } from "@/shared/components/common/Buttons/Button";
import {
  MailIcon,
  LockIcon,
  EyeIcon,
  EyeOffIcon,
  GoogleIcon,
} from "@/shared/components/icons/Icons";
import { AuthSplitLayout } from "./AuthSplitLayout";

interface LoginFormProps {
  showTopBar?: boolean;
}

export function LoginForm({
  showTopBar = true,
}: LoginFormProps) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState<{ email?: string; password?: string }>({});
  const [isLoading, setIsLoading] = useState(false);

  const routes = {
    register: "/register",
    forgot: "/forgot-password",
    success: "/profile",
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: { email?: string; password?: string } = {};

    if (!email.trim() || !email.includes("@")) {
      nextErrors.email = "من فضلك أدخلي بريد إلكتروني صحيح";
    }
    if (!password || password.length < 6) {
      nextErrors.password = "كلمة المرور يجب أن لا تقل عن 6 أحرف";
    }

    if (Object.keys(nextErrors).length > 0) {
      setError(nextErrors);
      return;
    }

    setError({});
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      router.push(routes.success);
    }, 900);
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
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="البريد الإلكتروني"
          type="email"
          dir="ltr"
          className="text-right"
          placeholder="name@example.com"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (error.email) setError((prev) => ({ ...prev, email: undefined }));
          }}
          error={error.email}
          icon={<MailIcon size={18} />}
          iconPosition="right"
        />

        {/* Password Field with Eye Toggle */}
        <div className="relative">
          <Input
            label="كلمة المرور"
            type={showPassword ? "text" : "password"}
            placeholder="••••••••"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              if (error.password)
                setError((prev) => ({ ...prev, password: undefined }));
            }}
            error={error.password}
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

        {/* Remember me & Forgot Password */}
        <div className="flex items-center justify-between pt-1">
          <label className="inline-flex items-center gap-2 text-small text-charcoal cursor-pointer select-none">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="w-4 h-4 rounded border-border accent-[#6F574C] cursor-pointer"
            />
            <span>تذكّريني</span>
          </label>

          <Link
            href={routes.forgot}
            className="text-small font-semibold text-taupe-dark hover:underline"
          >
            نسيتِ كلمة المرور؟
          </Link>
        </div>

        {/* Submit CTA */}
        <div className="pt-2">
          <Button
            type="submit"
            variant="primary"
            size="lg"
            fullWidth
            isLoading={isLoading}
          >
            تسجيل الدخول
          </Button>
        </div>

        {/* Divider */}
        <div className="relative flex items-center py-2">
          <div className="flex-grow border-t border-border" />
          <span className="flex-shrink mx-4 text-caption text-text-muted font-medium">
            أو المتابعة عبر
          </span>
          <div className="flex-grow border-t border-border" />
        </div>

        {/* Google Login */}
        <button
          type="button"
          onClick={() => router.push(routes.success)}
          className="w-full h-11 rounded-full bg-white border border-border hover:border-taupe hover:bg-cream/50 text-charcoal font-medium text-small flex items-center justify-center gap-2.5 transition-all cursor-pointer"
        >
          <GoogleIcon size={18} />
          <span>تسجيل الدخول بحساب Google</span>
        </button>

        {/* Register Redirect */}
        <p className="text-center text-small text-text-muted pt-3">
          ليس لديكِ حساب بعد؟{" "}
          <Link
            href={routes.register}
            className="font-bold text-taupe-dark hover:underline"
          >
            أنشئي حساباً جديداً
          </Link>
        </p>
      </form>
    </AuthSplitLayout>
  );
}

export default LoginForm;
