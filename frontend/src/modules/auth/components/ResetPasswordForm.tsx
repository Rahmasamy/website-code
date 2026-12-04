"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Input } from "@/shared/components/common/Input/Input";
import { Button } from "@/shared/components/common/Buttons/Button";
import { LockIcon, EyeIcon, EyeOffIcon } from "@/shared/components/icons/Icons";
import { isApiError } from "@/shared/types/api-error";
import { getErrorMessage, getFieldErrors } from "@/shared/lib/utils/Error/get-error-message";
import { AuthSplitLayout } from "./AuthSplitLayout";
import { RegisterProgress } from "./RegisterProgress";
import { StepSuccess } from "./StepSuccess";
import { AuthFormError } from "./AuthFormError";
import { OTP_ERROR_INVALID, OTP_ERROR_PARAM } from "./VerifyOtpForm";
import { useResetPassword } from "../hooks/useResetPassword";
import { passwordResetStore, type PendingPasswordReset } from "../store/auth.store";
import { AUTH_ROUTES, verifyOtpUrl } from "../config/api.config";
import { isStrongPassword, PASSWORD_MIN_LENGTH, PASSWORD_RULES_MESSAGE } from "../config/validation";

interface ResetPasswordFormProps {
  showTopBar?: boolean;
}

type ResetField = "password" | "confirmPassword";

export function ResetPasswordForm({ showTopBar = true }: ResetPasswordFormProps) {
  const router = useRouter();
  const resetPassword = useResetPassword();
  const [pending, setPending] = useState<PendingPasswordReset | null | undefined>(undefined);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<ResetField, string>>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [completed, setCompleted] = useState(false);

  // The email and code come from the OTP step, in memory only (lost on reload by design).
  useEffect(() => {
    setPending(passwordResetStore.get());
  }, []);

  const hasMinLength = password.length >= PASSWORD_MIN_LENGTH;
  const hasUpperAndLower = /[a-z]/.test(password) && /[A-Z]/.test(password);
  const hasNumberAndSymbol = /\d/.test(password) && /[^A-Za-z0-9]/.test(password);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pending) return;
    const nextErrors: Partial<Record<ResetField, string>> = {};
    if (!isStrongPassword(password)) {
      nextErrors.password = PASSWORD_RULES_MESSAGE;
    }
    if (confirmPassword !== password) {
      nextErrors.confirmPassword = "كلمتا المرور غير متطابقتين";
    }
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setFormError(null);
    resetPassword.mutate(
      { email: pending.email, otp: pending.otp, newPassword: password },
      {
        onSuccess: () => {
          passwordResetStore.clear();
          setCompleted(true);
        },
        onError: (err) => {
          if (isApiError(err) && (err.code === "INVALID_OTP" || err.code === "OTP_LOCKED")) {
            // The code is checked here; send the user back to enter (or request) a new one.
            passwordResetStore.clear();
            router.replace(`${verifyOtpUrl("reset", pending.email)}&${OTP_ERROR_PARAM}=${OTP_ERROR_INVALID}`);
            return;
          }
          const fieldErrors = getFieldErrors(err, { newPassword: "password" });
          setErrors(fieldErrors);
          setFormError(getErrorMessage(err));
        },
      },
    );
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

      {pending === null ? (
        <div className="space-y-4 text-center">
          <p role="alert" className="text-small text-charcoal">
            انتهت صلاحية خطوة استعادة كلمة المرور. ابدئي من جديد لإرسال رمز تحقق جديد.
          </p>
          <Link href={AUTH_ROUTES.FORGOT_PASSWORD} className="inline-block font-bold text-taupe-dark hover:underline">
            استعادة كلمة المرور
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <AuthFormError message={formError} />

          <div className="relative">
            <Input
              label="كلمة المرور الجديدة"
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              autoComplete="new-password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (errors.password) setErrors((p) => ({ ...p, password: undefined }));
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

          {/* Password rules (mirror the backend requirements) */}
          <ul className="flex flex-wrap gap-2 text-[11px]" aria-label="متطلبات كلمة المرور">
            {[
              { ok: hasMinLength, label: `${PASSWORD_MIN_LENGTH} أحرف على الأقل` },
              { ok: hasUpperAndLower, label: "حرف إنجليزي كبير وصغير" },
              { ok: hasNumberAndSymbol, label: "رقم ورمز" },
            ].map((rule) => (
              <li
                key={rule.label}
                className={`px-3 py-1 rounded-full border transition-colors ${
                  rule.ok
                    ? "bg-sage-light text-sage-dark border-sage/40 font-semibold"
                    : "bg-cream text-text-muted border-border"
                }`}
              >
                {rule.ok ? "✓" : "•"} {rule.label}
              </li>
            ))}
          </ul>

          <Input
            label="تأكيد كلمة المرور الجديدة"
            type={showPassword ? "text" : "password"}
            placeholder="أعيدي كتابة كلمة المرور الجديدة"
            autoComplete="new-password"
            value={confirmPassword}
            onChange={(e) => {
              setConfirmPassword(e.target.value);
              if (errors.confirmPassword) setErrors((p) => ({ ...p, confirmPassword: undefined }));
            }}
            error={errors.confirmPassword}
            icon={<LockIcon size={18} />}
            iconPosition="right"
          />

          <div className="pt-3">
            <Button type="submit" variant="primary" size="lg" fullWidth isLoading={resetPassword.isPending}>
              حفظ كلمة المرور الجديدة
            </Button>
          </div>
        </form>
      )}
    </AuthSplitLayout>
  );
}

export default ResetPasswordForm;
