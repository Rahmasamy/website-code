import React from "react";

interface RegisterProgressProps {
  currentStep: 1 | 2 | 3;
  steps?: [string, string, string];
}

export function RegisterProgress({
  currentStep,
  steps = ["أدخلي بريدك", "رمز التحقق", "كلمة المرور"],
}: RegisterProgressProps) {
  return (
    <div className="w-full mb-7" aria-label="خطوات التحقق">
      <div className="flex items-center justify-between relative">
        {/* Progress Background Track */}
        <div className="absolute top-4 right-8 left-8 h-0.5 bg-border -z-0" />
        {/* Active Progress Fill */}
        <div
          className="absolute top-4 right-8 h-0.5 bg-taupe-dark transition-all duration-300 -z-0"
          style={{
            width:
              currentStep === 1
                ? "0%"
                : currentStep === 2
                ? "calc(50% - 2rem)"
                : "calc(100% - 4rem)",
          }}
        />

        {steps.map((label, idx) => {
          const stepNumber = (idx + 1) as 1 | 2 | 3;
          const isCompleted = currentStep > stepNumber;
          const isActive = currentStep === stepNumber;

          return (
            <div
              key={label}
              className="relative z-10 flex flex-col items-center gap-1.5"
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-caption font-bold border-2 transition-all duration-200 ${
                  isCompleted
                    ? "bg-sage-dark border-sage-dark text-white"
                    : isActive
                    ? "bg-taupe-dark border-taupe-dark text-white shadow-soft scale-105"
                    : "bg-white border-border text-text-muted"
                }`}
              >
                {isCompleted ? "✓" : stepNumber}
              </div>
              <span
                className={`text-[11px] font-medium ${
                  isActive || isCompleted ? "text-charcoal font-semibold" : "text-text-muted"
                }`}
              >
                {label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default RegisterProgress;
