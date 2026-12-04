import React from "react";
import Link from "next/link";
import { Button } from "@/shared/components/common/Buttons/Button";
import { CheckCircleIcon } from "@/shared/components/icons/Icons";
import { AuthSplitLayout } from "./AuthSplitLayout";

interface StepSuccessProps {
  showTopBar?: boolean;
  title?: string;
  subtitle?: string;
}

export function StepSuccess({
  showTopBar = true,
  title = "تم تحديث كلمة المرور بنجاح!",
  subtitle = "يمكنك الآن تسجيل الدخول بكلمة المرور الجديدة والاستمتاع بتصفح بوكسات دفا المختارة بعناية.",
}: StepSuccessProps) {
  const loginHref = "/login";

  return (
    <AuthSplitLayout
      showTopBar={showTopBar}
      badgeText="تمت العملية بنجاح"
      title={title}
      subtitle={subtitle}
      visualTitle="أهلاً بكِ في دفا دائماً"
      visualSubtitle="يسعدنا مرافقتك في أجمل لحظات الأمومة والاحتفاء بكل مناسبة دافئة."
      imageUrl="/images/auth-dafa-visual.jpg"
    >
      <div className="bg-cream/60 border border-border rounded-2xl p-6 text-center mb-6">
        <div className="w-16 h-16 rounded-full bg-sage-light text-sage-dark flex items-center justify-center mx-auto mb-3 shadow-xs">
          <CheckCircleIcon size={32} />
        </div>
        <p className="text-body font-bold text-charcoal mb-1">
          حسابك جاهز للاستخدام
        </p>
        <p className="text-small text-text-muted">
          تم تأكيد بياناتك بنجاح ويمكنك الدخول مباشرة
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <Link href={loginHref} className="flex-1">
          <Button variant="primary" size="lg" fullWidth>
            تسجيل الدخول الآن
          </Button>
        </Link>
        <Link href="/" className="flex-1">
          <Button variant="outline" size="lg" fullWidth>
            العودة للرئيسية
          </Button>
        </Link>
      </div>
    </AuthSplitLayout>
  );
}

export default StepSuccess;
