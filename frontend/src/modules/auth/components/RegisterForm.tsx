"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Input } from "@/shared/components/common/Input/Input";
import { Button } from "@/shared/components/common/Buttons/Button";
import {
  UserIcon,
  MailIcon,
  PhoneIcon,
  LockIcon,
  EyeIcon,
  EyeOffIcon,
  GoogleIcon,
} from "@/shared/components/icons/Icons";
import { AuthSplitLayout } from "./AuthSplitLayout";

interface RegisterFormProps {
  showTopBar?: boolean;
}

export function RegisterForm({
  showTopBar = true,
}: RegisterFormProps) {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(true);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);

  const routes = {
    login: "/login",
    otp: "/verify-otp",
          };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (!fullName.trim()) {
      nextErrors.fullName = "من فضلك أدخلي اسمك بالكامل";
    }
    if (!email.trim() || !email.includes("@")) {
      nextErrors.email = "من فضلك أدخلي بريد إلكتروني صحيح";
    }
    if (!phone.trim() || phone.length < 11) {
      nextErrors.phone = "من فضلك أدخلي رقم موبايل صحيح";
    }
    if (!password || password.length < 6) {
      nextErrors.password = "كلمة المرور يجب أن تكون 6 أحرف على الأقل";
    }
    if (confirmPassword !== password) {
      nextErrors.confirmPassword = "كلمتا المرور غير متطابقتين";
    }
    if (!acceptedTerms) {
      nextErrors.terms = "يرجى الموافقة على الشروط والأحكام للمتابعة";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      router.push(
        `${routes.otp}?flow=register&email=${encodeURIComponent(email)}`
      );
    }, 900);
  };

  return (
    <AuthSplitLayout
      showTopBar={showTopBar}
      badgeText="انضمي لعائلة دفا"
      title="إنشاء حساب جديد"
      subtitle="استمتعي بتجربة تسوق مخصصة، تتبع فوري للطلبات، وحفظ البوكسات في مفضلتك."
      visualTitle="بدايات دافئة للأم والمولود"
      visualSubtitle="انضمي لأكثر من 10,000 أم في مصر واحصلي على عروض حصرية وهدايا ترحيبية."
      imageUrl="/images/auth-register-visual.jpg"
    >
      <form onSubmit={handleSubmit} className="space-y-3.5">
        <Input
          label="الاسم بالكامل"
          type="text"
          placeholder="مثال: سارة أحمد"
          value={fullName}
          onChange={(e) => {
            setFullName(e.target.value);
            if (errors.fullName) setErrors((p) => ({ ...p, fullName: "" }));
          }}
          error={errors.fullName}
          icon={<UserIcon size={18} />}
          iconPosition="right"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <Input
            label="البريد الإلكتروني"
            type="email"
            dir="ltr"
            className="text-right"
            placeholder="name@example.com"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors((p) => ({ ...p, email: "" }));
            }}
            error={errors.email}
            icon={<MailIcon size={18} />}
            iconPosition="right"
          />

          <Input
            label="رقم الموبايل"
            type="tel"
            dir="ltr"
            className="text-right"
            placeholder="01xxxxxxxxx"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              if (errors.phone) setErrors((p) => ({ ...p, phone: "" }));
            }}
            error={errors.phone}
            icon={<PhoneIcon size={18} />}
            iconPosition="right"
          />
        </div>

        <div className="relative">
          <Input
            label="كلمة المرور"
            type={showPassword ? "text" : "password"}
            placeholder="••••••••"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              if (errors.password) setErrors((p) => ({ ...p, password: "" }));
            }}
            error={errors.password}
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

        <Input
          label="تأكيد كلمة المرور"
          type={showPassword ? "text" : "password"}
          placeholder="أعيدي كتابة كلمة المرور"
          value={confirmPassword}
          onChange={(e) => {
            setConfirmPassword(e.target.value);
            if (errors.confirmPassword)
              setErrors((p) => ({ ...p, confirmPassword: "" }));
          }}
          error={errors.confirmPassword}
          icon={<LockIcon size={18} />}
          iconPosition="right"
        />

        {/* Terms Checkbox */}
        <div>
          <label className="inline-flex items-center gap-2 text-caption text-charcoal cursor-pointer select-none">
            <input
              type="checkbox"
              checked={acceptedTerms}
              onChange={(e) => {
                setAcceptedTerms(e.target.checked);
                if (errors.terms) setErrors((p) => ({ ...p, terms: "" }));
              }}
              className="w-4 h-4 rounded border-border accent-[#6F574C] cursor-pointer"
            />
            <span>
              أوافق على{" "}
              <span className="font-semibold text-taupe-dark underline">
                الشروط والأحكام
              </span>{" "}
              وسياسة الخصوصية الخاصة بدفا
            </span>
          </label>
          {errors.terms && (
            <span className="block text-caption text-error mt-1">
              {errors.terms}
            </span>
          )}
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
            إنشاء الحساب وإرسال رمز التحقق
          </Button>
        </div>

        {/* Google Signup */}
        <button
          type="button"
          onClick={() => router.push(routes.otp)}
          className="w-full h-11 rounded-full bg-white border border-border hover:border-taupe hover:bg-cream/50 text-charcoal font-medium text-small flex items-center justify-center gap-2.5 transition-all cursor-pointer"
        >
          <GoogleIcon size={18} />
          <span>التسجيل السريع عبر Google</span>
        </button>

        {/* Login Redirect */}
        <p className="text-center text-small text-text-muted pt-2">
          لديكِ حساب بالفعل؟{" "}
          <Link
            href={routes.login}
            className="font-bold text-taupe-dark hover:underline"
          >
            تسجيل الدخول
          </Link>
        </p>
      </form>
    </AuthSplitLayout>
  );
}

export default RegisterForm;
