"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/shared/components/common/Input/Input";
import { Button } from "@/shared/components/common/Buttons/Button";
import { LockIcon, EyeIcon, EyeOffIcon } from "@/shared/components/icons/Icons";
import { AuthSplitLayout } from "./AuthSplitLayout";
import { RegisterProgress } from "./RegisterProgress";
import { StepSuccess } from "./StepSuccess";

interface ResetPasswordFormProps {
  showTopBar?: boolean;
}

export function ResetPasswordForm({
  showTopBar = true,
}: ResetPasswordFormProps) {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{
    password?: string;
    confirmPassword?: string;
  }>({});
  const [isLoading, setIsLoading] = useState(false);
  const [completed, setCompleted] = useState(false);

  const hasMinLength = password.length >= 8;
  const hasNumberOrSymbol = /[0-9!@#$%^&*]/.test(password);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: { password?: string; confirmPassword?: string } = {};

    if (!password || password.length < 8) {
      nextErrors.password = "كلمة المرور يجب أن لا تقل عن 8 أحرف";
    }
    if (confirmPassword !== password) {
      nextErrors.confirmPassword = "كلمتا المرور غير متطابقتين";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setCompleted(true);
    }, 900);
  };

  if (completed) {
    return <StepSuccess showTopBar={showTopBar} />;
  }

  return (
    <AuthSplitLayout
      showTopBar={showTopBar}
      badgeText="الخطوة الأخيرة"
      title="تعيين كلمة مرور جديدة"
      subtitle="اختاري كلمة مرور قوية وسهلة التذكر لحماية حسابك لدى براند دفا."
      visualTitle="بداية جديدة لحسابكِ"
      visualSubtitle="بعد حفظ كلمة المرور الجديدة، يمكنك العودة فوراً لتسوق أجمل بوكسات المواليد والأمهات."
      imageUrl="/images/auth-reset-visual.jpg"
    >
      <RegisterProgress currentStep={3} />

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="relative">
          <Input
            label="كلمة المرور الجديدة"
            type={showPassword ? "text" : "password"}
            placeholder="••••••••"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              if (errors.password)
                setErrors((p) => ({ ...p, password: undefined }));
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

        {/* Password Strength Pills */}
        <div className="flex flex-wrap gap-2 text-[11px]">
          <span
            className={`px-3 py-1 rounded-full border transition-colors ${
              hasMinLength
                ? "bg-sage-light text-sage-dark border-sage/40 font-semibold"
                : "bg-cream text-text-muted border-border"
            }`}
          >
            {hasMinLength ? "✓" : "•"} 8 أحرف على الأقل
          </span>
          <span
            className={`px-3 py-1 rounded-full border transition-colors ${
              hasNumberOrSymbol
                ? "bg-sage-light text-sage-dark border-sage/40 font-semibold"
                : "bg-cream text-text-muted border-border"
            }`}
          >
            {hasNumberOrSymbol ? "✓" : "•"} تحتوي على رقم أو رمز
          </span>
        </div>

        <Input
          label="تأكيد كلمة المرور الجديدة"
          type={showPassword ? "text" : "password"}
          placeholder="أعيدي كتابة كلمة المرور الجديدة"
          value={confirmPassword}
          onChange={(e) => {
            setConfirmPassword(e.target.value);
            if (errors.confirmPassword)
              setErrors((p) => ({ ...p, confirmPassword: undefined }));
          }}
          error={errors.confirmPassword}
          icon={<LockIcon size={18} />}
          iconPosition="right"
        />

        <div className="pt-3">
          <Button
            type="submit"
            variant="primary"
            size="lg"
            fullWidth
            isLoading={isLoading}
          >
            حفظ كلمة المرور الجديدة
          </Button>
        </div>
      </form>
    </AuthSplitLayout>
  );
}

export default ResetPasswordForm;
