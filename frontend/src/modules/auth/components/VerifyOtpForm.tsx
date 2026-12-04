"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { InputOtp } from "@/shared/components/common/Input/InputOtp";
import { Button } from "@/shared/components/common/Buttons/Button";
import { ArrowRightIcon, ShieldCheckIcon } from "@/shared/components/icons/Icons";
import { AuthSplitLayout } from "./AuthSplitLayout";
import { RegisterProgress } from "./RegisterProgress";

interface VerifyOtpFormProps {
  showTopBar?: boolean;
  email?: string;
  flow?: "reset" | "register";
}

export function VerifyOtpForm({
  showTopBar = true,
  email: initialEmail = "sara@dafa.eg",
  flow: initialFlow = "reset",
}: VerifyOtpFormProps) {
  const router = useRouter();
  const [email, setEmail] = useState(initialEmail);
  const [flow, setFlow] = useState<"reset" | "register">(initialFlow);
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [countdown, setCountdown] = useState(45);
  const [resentMessage, setResentMessage] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const paramEmail = params.get("email");
    const paramFlow = params.get("flow");
    if (paramEmail) setEmail(paramEmail);
    if (paramFlow === "register" || paramFlow === "reset") setFlow(paramFlow);
  }, []);

  const routes = {
    forgot: "/forgot-password",
    newPass: "/reset-password",
    success: "/login",
  };

  useEffect(() => {
    if (countdown <= 0) return;
    const timer = setInterval(() => {
      setCountdown((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [countdown]);

  const handleResend = () => {
    if (countdown > 0) return;
    setCountdown(45);
    setResentMessage(true);
    setTimeout(() => setResentMessage(false), 3000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.length < 6) {
      setError("من فضلك أدخلي رمز التحقق المكون من 6 أرقام بالكامل");
      return;
    }

    setError("");
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      if (flow === "register") {
        router.push(routes.success);
      } else {
        router.push(routes.newPass);
      }
    }, 900);
  };

  return (
    <AuthSplitLayout
      showTopBar={showTopBar}
      badgeText="تأكيد الهوية"
      title="أدخلي رمز التحقق (OTP)"
      subtitle="أدخلنا للتو رمزاً مكوناً من 6 أرقام إلى بريدك الإلكتروني، قومي بكتابته هنا للمتابعة."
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

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Target Email Banner */}
        <div className="bg-cream/80 border border-border rounded-2xl p-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-sage-light text-sage-dark flex items-center justify-center flex-shrink-0">
              <ShieldCheckIcon size={16} />
            </div>
            <div className="text-right">
              <span className="text-[11px] text-text-muted block">
                تم الإرسال إلى البريد:
              </span>
              <span dir="ltr" className="text-small font-bold text-charcoal">
                {email}
              </span>
            </div>
          </div>

          <Link
            href={routes.forgot}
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
            length={6}
            value={otp}
            onChange={(val) => {
              setOtp(val);
              if (error) setError("");
            }}
            error={error}
          />
        </div>

        {/* Resend Countdown */}
        <div className="text-center">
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
              className="text-small font-bold text-taupe-dark hover:underline cursor-pointer"
            >
              إعادة إرسال رمز التحقق الآن
            </button>
          )}
          {resentMessage && (
            <span className="block text-caption text-sage-dark font-semibold mt-1">
              ✓ تم إعادة إرسال رمز جديد إلى بريدك
            </span>
          )}
        </div>

        {/* Verify CTA */}
        <Button
          type="submit"
          variant="primary"
          size="lg"
          fullWidth
          isLoading={isLoading}
        >
          تأكيد الرمز والمتابعة
        </Button>

        <div className="text-center">
          <Link
            href={routes.forgot}
            className="inline-flex items-center gap-1.5 text-small font-semibold text-text-muted hover:text-taupe-dark"
          >
            <ArrowRightIcon size={16} />
            <span>العودة للخطوة السابقة</span>
          </Link>
        </div>
      </form>
    </AuthSplitLayout>
  );
}

export default VerifyOtpForm;
