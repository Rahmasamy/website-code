import { describe, expect, it } from "vitest";
import { ApiError } from "@/shared/types/api-error";
import { getErrorMessage, getFieldErrors } from "@/shared/lib/utils/Error/get-error-message";
import { getSafeRedirect } from "@/shared/lib/utils/Auth/auth-session";
import { isStrongPassword, isValidOtp, isValidPhone } from "@/modules/auth/config/validation";
import { verifyOtpUrl } from "@/modules/auth/config/api.config";

describe("getSafeRedirect (open-redirect protection)", () => {
  it.each([
    ["/checkout", "/checkout"],
    ["/shop/essential-box?x=1", "/shop/essential-box?x=1"],
  ])("keeps the relative path %s", (next, expected) => {
    expect(getSafeRedirect(next, "/profile")).toBe(expected);
  });

  it.each([null, undefined, "", "https://evil.example", "//evil.example", "/\\evil.example", "javascript:alert(1)"])(
    "falls back for %p",
    (next) => {
      expect(getSafeRedirect(next, "/profile")).toBe("/profile");
    },
  );
});

describe("getErrorMessage", () => {
  it("returns Arabic messages per error code", () => {
    expect(getErrorMessage(new ApiError(401, "INVALID_CREDENTIALS", "x"))).toBe("البريد الإلكتروني أو كلمة المرور غير صحيحة");
    expect(getErrorMessage(new ApiError(403, "OTP_LOCKED", "x"))).toContain("اطلبي رمزاً جديداً");
  });

  it("includes the retry time for rate limits", () => {
    expect(getErrorMessage(new ApiError(429, "RATE_LIMITED", "x", { retryAfterSeconds: 30 }))).toContain("30");
  });

  it("shows a reference code for unexpected server errors and a generic text for unknown values", () => {
    expect(getErrorMessage(new ApiError(500, "INTERNAL_ERROR", "x", { correlationId: "abc" }))).toContain("abc");
    expect(getErrorMessage(new Error("boom"))).toBe("حدث خطأ غير متوقع. حاولي مرة أخرى");
  });
});

describe("getFieldErrors", () => {
  it("maps VALIDATION_FAILED details to form fields with Arabic messages", () => {
    const error = new ApiError(400, "VALIDATION_FAILED", "x", {
      details: [
        { field: "name", messages: ["name should not be empty"] },
        { field: "phone", messages: ["phone must be a number string"] },
      ],
    });

    expect(getFieldErrors(error, { name: "fullName" })).toEqual({
      fullName: "من فضلك اكتبي الاسم بالكامل",
      phone: "رقم الموبايل غير صحيح",
    });
  });

  it("returns nothing for other errors", () => {
    expect(getFieldErrors(new ApiError(409, "USER_ALREADY_EXISTS", "x"))).toEqual({});
  });
});

describe("auth validation (mirrors backend DTO rules)", () => {
  it("requires 8-72 chars with upper, lower, digit and symbol", () => {
    expect(isStrongPassword("Str0ng!Pass")).toBe(true);
    expect(isStrongPassword("weakpass")).toBe(false);
    expect(isStrongPassword("NoDigits!!")).toBe(false);
    expect(isStrongPassword("Sh0rt!")).toBe(false);
    expect(isStrongPassword(`A1!${"a".repeat(70)}`)).toBe(false);
  });

  it("validates phone and OTP formats", () => {
    expect(isValidPhone("01012345678")).toBe(true);
    expect(isValidPhone("+201012345678")).toBe(false);
    expect(isValidOtp("123456")).toBe(true);
    expect(isValidOtp("12345")).toBe(false);
  });

  it("builds OTP page URLs without the code", () => {
    expect(verifyOtpUrl("register", "a+b@example.com")).toBe("/verify-otp?flow=register&email=a%2Bb%40example.com");
  });
});
