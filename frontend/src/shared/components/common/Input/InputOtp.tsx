"use client";

import React, { useRef } from "react";

export interface InputOtpProps {
  length?: number;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  disabled?: boolean;
}

export function InputOtp({
  length = 6,
  value,
  onChange,
  error,
  disabled = false,
}: InputOtpProps) {
  const inputsRef = useRef<Array<HTMLInputElement | null>>([]);
  const digits = Array.from({ length }, (_, idx) => value[idx] || "");

  const focusIndex = (idx: number) => {
    const clamped = Math.max(0, Math.min(length - 1, idx));
    inputsRef.current[clamped]?.focus();
    inputsRef.current[clamped]?.select();
  };

  // Latest value, updated synchronously on every change. Focus moves happen inside the change
  // handler, before React re-renders with the new `value`, so reading the prop there would be stale.
  const latestValueRef = useRef(value);
  latestValueRef.current = value;

  const emit = (next: string) => {
    latestValueRef.current = next;
    onChange(next);
  };

  // The value is a contiguous string ("12" = first two boxes filled), so digits are always
  // written at the first empty box. Typing into a later box would otherwise land in the
  // first box and look like nothing was written.
  const getFirstEmptyIndex = () => Math.min(latestValueRef.current.length, length - 1);

  const handleFocus = (index: number) => {
    const firstEmptyIndex = getFirstEmptyIndex();
    if (index > firstEmptyIndex) {
      focusIndex(firstEmptyIndex);
    }
  };

  const handleChange = (index: number, raw: string) => {
    const cleaned = raw.replace(/\D/g, "");
    if (!cleaned) {
      const next = digits.slice();
      next[index] = "";
      emit(next.join(""));
      return;
    }

    if (cleaned.length > 1 && raw.length > 2) {
      // Pasted or autofilled multi-digit input
      const chars = cleaned.slice(0, length);
      emit(chars);
      focusIndex(Math.min(length - 1, chars.length));
      return;
    }

    // A filled box receives the old digit plus the new one; keep only the newly typed digit.
    const typed = cleaned.slice(-1);
    const target = Math.min(index, getFirstEmptyIndex());
    const next = digits.slice();
    next[target] = typed;
    emit(next.join("").slice(0, length));
    if (target < length - 1) {
      focusIndex(target + 1);
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace") {
      if (digits[index]) {
        const next = digits.slice();
        next[index] = "";
        emit(next.join(""));
      } else if (index > 0) {
        const next = digits.slice();
        next[index - 1] = "";
        emit(next.join(""));
        focusIndex(index - 1);
      }
      e.preventDefault();
    } else if (e.key === "ArrowLeft" && index > 0) {
      focusIndex(index - 1);
      e.preventDefault();
    } else if (e.key === "ArrowRight" && index < length - 1) {
      focusIndex(index + 1);
      e.preventDefault();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, length);
    if (pasted) {
      emit(pasted);
      focusIndex(Math.min(length - 1, pasted.length - 1));
    }
  };

  return (
    <div className="flex flex-col items-center gap-2 w-full">
      {/* Keep OTP boxes LTR so digits always read left-to-right */}
      <div dir="ltr" className="flex items-center justify-center gap-2 sm:gap-3 w-full">
        {digits.map((digit, index) => (
          <input
            key={index}
            ref={(el) => {
              inputsRef.current[index] = el;
            }}
            type="text"
            inputMode="numeric"
            autoComplete="one-time-code"
            value={digit}
            disabled={disabled}
            onFocus={() => handleFocus(index)}
            onClick={(e) => e.currentTarget.select()}
            onChange={(e) => handleChange(index, e.target.value)}
            onKeyDown={(e) => handleKeyDown(index, e)}
            onPaste={handlePaste}
            aria-label={`رقم التحقق ${index + 1}`}
            className={`w-11 h-12 sm:w-12 sm:h-14 text-center text-h2 font-bold font-sans rounded-xl border bg-white text-charcoal transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-taupe-dark focus:border-taupe-dark ${
              error
                ? "border-error focus:ring-error"
                : digit
                ? "border-taupe-dark bg-cream/40 shadow-xs"
                : "border-border hover:border-taupe"
            }`}
          />
        ))}
      </div>

      {error && (
        <span className="text-caption text-error font-medium text-center mt-1">
          {error}
        </span>
      )}
    </div>
  );
}

export default InputOtp;
