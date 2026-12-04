"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Input } from "@/shared/components/common/Input/Input";
import { Button } from "@/shared/components/common/Buttons/Button";
import { UserIcon, MailIcon, PhoneIcon, LockIcon, EyeIcon, EyeOffIcon } from "@/shared/components/icons/Icons";
import { getErrorMessage, getFieldErrors } from "@/shared/lib/utils/Error/get-error-message";
import { AuthSplitLayout } from "./AuthSplitLayout";
import { AuthFormError } from "./AuthFormError";
import { useRegister } from "../hooks/useRegister";
import { AUTH_ROUTES, verifyOtpUrl } from "../config/api.config";
import { isStrongPassword, isValidPhone, PASSWORD_RULES_MESSAGE } from "../config/validation";

interface RegisterFormProps {
  showTopBar?: boolean;
}

type RegisterField = "fullName" | "email" | "phone" | "password" | "confirmPassword" | "terms";

/** API field names that differ from this form's field names. */
const API_FIELD_MAP = { name: "fullName" };

export function RegisterForm({ showTopBar = true }: RegisterFormProps) {
  const router = useRouter();
  const register = useRegister();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<RegisterField, string>>>({});
  const [formError, setFormError] = useState<string | null>(null);

  const clearError = (field: RegisterField) => {
    if (errors[field]) setErrors((p) => ({ ...p, [field]: undefined }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Partial<Record<RegisterField, string>> = {};

    if (!fullName.trim()) {
      nextErrors.fullName = "من فضلك أدخلي اسمك بالكامل";
    }
    if (!email.trim() || !email.includes("@")) {
      nextErrors.email = "من فضلك أدخلي بريد إلكتروني صحيح";
    }
    if (!isValidPhone(phone.trim())) {
      nextErrors.phone = "من فضلك أدخلي رقم موبايل صحيح (أرقام فقط)";
    }
    if (!isStrongPassword(password)) {
      nextErrors.password = PASSWORD_RULES_MESSAGE;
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
    setFormError(null);
    const trimmedEmail = email.trim();
    register.mutate(
      { name: fullName.trim(), email: trimmedEmail, phone: phone.trim(), password },
      {
        onSuccess: () => router.push(verifyOtpUrl("register", trimmedEmail)),
        onError: (error) => {
          setErrors(getFieldErrors(error, API_FIELD_MAP));
          setFormError(getErrorMessage(error));
        },
      },
    );
  };

  return (
    <AuthSplitLayout
      showTopBar={showTopBar}
      badgeText="انضمي لعائلة دفا"
      title="إنشاء حساب جديد"
      subtitle="استمتعي بتجربة تسوق مخصصة، تتبع فوري للطلبات، وحفظ البوكسات في مفضلتك."
      visualTitle="بدايات دافئة للأم والمولود"
      visualSubtitle="أنشئي حسابك لتتابعي طلباتك وتحفظي عناوينك وبوكساتك المفضلة في مكان واحد."
      imageUrl="/images/auth-register-visual.jpg"
    >
      <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
        <AuthFormError message={formError} />

        <Input
          label="الاسم بالكامل"
          type="text"
          placeholder="مثال: سارة أحمد"
          autoComplete="name"
          value={fullName}
          onChange={(e) => {
            setFullName(e.target.value);
            clearError("fullName");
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
            autoComplete="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              clearError("email");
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
            autoComplete="tel"
            inputMode="numeric"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              clearError("phone");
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
            autoComplete="new-password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              clearError("password");
            }}
            error={errors.password}
            helperText={errors.password ? undefined : PASSWORD_RULES_MESSAGE}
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
          autoComplete="new-password"
          value={confirmPassword}
          onChange={(e) => {
            setConfirmPassword(e.target.value);
            clearError("confirmPassword");
          }}
          error={errors.confirmPassword}
          icon={<LockIcon size={18} />}
          iconPosition="right"
        />

        {/* Terms Checkbox (unchecked by default: consent must be an explicit choice) */}
        <div>
          <label className="inline-flex items-center gap-2 text-caption text-charcoal cursor-pointer select-none">
            <input
              type="checkbox"
              checked={acceptedTerms}
              onChange={(e) => {
                setAcceptedTerms(e.target.checked);
                clearError("terms");
              }}
              aria-invalid={Boolean(errors.terms)}
              aria-describedby={errors.terms ? "register-terms-error" : undefined}
              className="w-4 h-4 rounded border-border accent-[#6F574C] cursor-pointer"
            />
            <span>
              أوافق على{" "}
              <span className="font-semibold text-taupe-dark underline">الشروط والأحكام</span>{" "}
              وسياسة الخصوصية الخاصة بدفا
            </span>
          </label>
          {errors.terms && (
            <span id="register-terms-error" role="alert" className="block text-caption text-error mt-1">
              {errors.terms}
            </span>
          )}
        </div>

        {/* Submit CTA */}
        <div className="pt-2">
          <Button type="submit" variant="primary" size="lg" fullWidth isLoading={register.isPending}>
            إنشاء الحساب وإرسال رمز التحقق
          </Button>
        </div>

        {/* Login Redirect */}
        <p className="text-center text-small text-text-muted pt-2">
          لديكِ حساب بالفعل؟{" "}
          <Link href={AUTH_ROUTES.LOGIN} className="font-bold text-taupe-dark hover:underline">
            تسجيل الدخول
          </Link>
        </p>
      </form>
    </AuthSplitLayout>
  );
}

export default RegisterForm;
