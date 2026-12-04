"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { InputOtp } from "@/shared/components/common/Input/InputOtp";
import { Button } from "@/shared/components/common/Buttons/Button";
import { ArrowRightIcon, ShieldCheckIcon } from "@/shared/components/icons/Icons";
import { ApiError, isApiError } from "@/shared/types/api-error";
import { getErrorMessage } from "@/shared/lib/utils/Error/get-error-message";
import { getSafeRedirect, NEXT_PARAM } from "@/shared/lib/utils/Auth/auth-session";
import { AuthSplitLayout } from "./AuthSplitLayout";
import { RegisterProgress } from "./RegisterProgress";
import { useResendVerification, useVerifyEmail } from "../hooks/useVerifyOtp";
import { useForgetPassword } from "../hooks/useForgetPassword";
import { passwordResetStore } from "../store/auth.store";
import { AUTH_ROUTES } from "../config/api.config";
import { isValidOtp, OTP_LENGTH } from "../config/validation";
import type { OtpFlow } from "../types/auth.types";

const RESEND_COOLDOWN_SECONDS = 45;
const RESENT_NOTICE_MS = 3000;
/** Set by the reset page when the code turned out to be wrong or expired. */
export const OTP_ERROR_PARAM = "error";
export const OTP_ERROR_INVALID = "otp";

interface VerifyOtpFormProps {
  showTopBar?: boolean;
}

export function VerifyOtpForm({ showTopBar = true }: VerifyOtpFormProps) {
  const router = useRouter();
  const verifyEmail = useVerifyEmail();
  const resendVerification = useResendVerification();
  const requestPasswordReset = useForgetPassword();
  const [email, setEmail] = useState<string | null>(null);
  const [flow, setFlow] = useState<OtpFlow>("register");
  const [paramsLoaded, setParamsLoaded] = useState(false);
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [countdown, setCountdown] = useState(RESEND_COOLDOWN_SECONDS);
  const [resentMessage, setResentMessage] = useState(false);

  // Read query params on the client so the page stays statically rendered.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const paramFlow = params.get("flow");
    setEmail(params.get("email"));
    if (paramFlow === "register" || paramFlow === "reset") setFlow(paramFlow);
    if (params.get(OTP_ERROR_PARAM) === OTP_ERROR_INVALID) {
      setError(getErrorMessage(new ApiError(400, "INVALID_OTP", "Invalid or expired code")));
    }
    setParamsLoaded(true);
  }, []);

  useEffect(() => {
    if (countdown <= 0) return;
    const timer = setInterval(() => setCountdown((prev) => Math.max(0, prev - 1)), 1000);
    return () => clearInterval(timer);
  }, [countdown]);

  const startOverRoute = flow === "register" ? AUTH_ROUTES.REGISTER : AUTH_ROUTES.FORGOT_PASSWORD;
  const isResending = resendVerification.isPending || requestPasswordReset.isPending;

  const handleResend = () => {
    if (countdown > 0 || !email || isResending) return;
    const callbacks = {
      onSuccess: () => {
        setOtp("");
        setError("");
        setCountdown(RESEND_COOLDOWN_SECONDS);
        setResentMessage(true);
        setTimeout(() => setResentMessage(false), RESENT_NOTICE_MS);
      },
      onError: (err: unknown) => setError(getErrorMessage(err)),
    };
    if (flow === "register") {
      resendVerification.mutate({ email }, callbacks);
    } else {
      requestPasswordReset.mutate({ email }, callbacks);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    if (!isValidOtp(otp)) {
      setError(`من فضلك أدخلي رمز التحقق المكون من ${OTP_LENGTH} أرقام بالكامل`);
      return;
    }
    setError("");

    if (flow === "reset") {
      // The reset endpoint checks the code together with the new password (next page).
      passwordResetStore.set({ email, otp });
      router.push(AUTH_ROUTES.RESET_PASSWORD);
      return;
    }

    verifyEmail.mutate(
      { email, otp },
      {
        onSuccess: () => {
          const next = new URLSearchParams(window.location.search).get(NEXT_PARAM);
          router.replace(getSafeRedirect(next, AUTH_ROUTES.AFTER_SIGN_IN));
        },
        onError: (err) => {
          if (isApiError(err) && err.code === "OTP_LOCKED") {
            setOtp("");
            setCountdown(0); // allow requesting a new code right away
          }
          setError(getErrorMessage(err));
        },
      },
    );
  };

  const missingEmail = paramsLoaded && !email;

  return (
    <AuthSplitLayout
      showTopBar={showTopBar}
      badgeText="تأكيد الهوية"
      title="أدخلي رمز التحقق (OTP)"
      subtitle="أرسلنا للتو رمزاً مكوناً من 6 أرقام إلى بريدك الإلكتروني، قومي بكتابته هنا للمتابعة."
      visualTitle="خطوة واحدة تفصلك عن حسابك"
      visualSubtitle="نحرص في دفا على تأمين حسابك وبيانات عائلتك بأعلى معايير الخصوصية."
      imageUrl="/images/auth-otp-visual.jpg"
    >
      <RegisterProgress
        currentStep={2}
        steps={
          flow === "register"
            ? ["بيانات الحساب", "رمز التحقق", "تفعيل الحساب"]
            : ["أدخلي بريدك", "رمز التحقق", "كلمة المرور"]
        }
      />

      {missingEmail ? (
        <div className="space-y-4 text-center">
          <p role="alert" className="text-small text-charcoal">
            لم نتمكن من معرفة البريد الإلكتروني المطلوب تأكيده. ابدئي الخطوة من جديد من فضلك.
          </p>
          <Link href={startOverRoute} className="inline-block font-bold text-taupe-dark hover:underline">
            {flow === "register" ? "إنشاء حساب" : "استعادة كلمة المرور"}
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6" noValidate>
          {/* Target Email Banner */}
          <div className="bg-cream/80 border border-border rounded-2xl p-3.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-sage-light text-sage-dark flex items-center justify-center flex-shrink-0">
                <ShieldCheckIcon size={16} />
              </div>
              <div className="text-right">
                <span className="text-[11px] text-text-muted block">تم الإرسال إلى البريد:</span>
                <span dir="ltr" className="text-small font-bold text-charcoal">
                  {email}
                </span>
              </div>
            </div>

            <Link
              href={startOverRoute}
              className="text-caption font-semibold text-taupe-dark hover:underline whitespace-nowrap"
            >
              تغيير البريد
            </Link>
          </div>

          {/* 6-Digit OTP Input Boxes */}
          <div>
            <label className="block text-small font-semibold text-charcoal mb-3 text-center">
              اكتبي رمز التحقق المكون من 6 أرقام
            </label>
            <InputOtp
              length={OTP_LENGTH}
              value={otp}
              onChange={(val) => {
                setOtp(val);
                if (error) setError("");
              }}
              error={error}
            />
          </div>

          {/* Resend Countdown */}
          <div className="text-center" aria-live="polite">
            {countdown > 0 ? (
              <p className="text-small text-text-muted">
                لم يصلك الرمز؟ يمكنك إعادة الإرسال خلال{" "}
                <span className="font-bold text-taupe-dark font-sans">
                  00:{countdown < 10 ? `0${countdown}` : countdown}
                </span>
              </p>
            ) : (
              <button
                type="button"
                onClick={handleResend}
                disabled={isResending}
                className="text-small font-bold text-taupe-dark hover:underline cursor-pointer disabled:opacity-50"
              >
                إعادة إرسال رمز التحقق الآن
              </button>
            )}
            {resentMessage && (
              <span className="block text-caption text-sage-dark font-semibold mt-1">
                ✓ تم إرسال رمز جديد إلى بريدك
              </span>
            )}
          </div>

          {/* Verify CTA */}
          <Button type="submit" variant="primary" size="lg" fullWidth isLoading={verifyEmail.isPending}>
            تأكيد الرمز والمتابعة
          </Button>

          <div className="text-center">
            <Link
              href={startOverRoute}
              className="inline-flex items-center gap-1.5 text-small font-semibold text-text-muted hover:text-taupe-dark"
            >
              <ArrowRightIcon size={16} />
              <span>العودة للخطوة السابقة</span>
            </Link>
          </div>
        </form>
      )}
    </AuthSplitLayout>
  );
}

export default VerifyOtpForm;
