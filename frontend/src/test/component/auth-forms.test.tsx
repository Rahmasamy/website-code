import React from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { QueryClientProvider } from "@tanstack/react-query";
import { makeQueryClient } from "@/shared/lib/react-query/query-client";
import { ApiError } from "@/shared/types/api-error";

const router = { push: vi.fn(), replace: vi.fn(), back: vi.fn(), refresh: vi.fn(), prefetch: vi.fn() };
vi.mock("next/navigation", () => ({ useRouter: () => router }));

vi.mock("@/modules/auth/services/login", () => ({ loginUser: vi.fn() }));
vi.mock("@/modules/auth/services/register", () => ({ registerUser: vi.fn() }));
vi.mock("@/modules/auth/services/verify-otp", () => ({ verifyEmail: vi.fn(), resendVerification: vi.fn() }));
vi.mock("@/modules/auth/services/forgot-password", () => ({ requestPasswordReset: vi.fn() }));
vi.mock("@/modules/auth/services/reset-password", () => ({ resetPassword: vi.fn() }));

import { loginUser } from "@/modules/auth/services/login";
import { registerUser } from "@/modules/auth/services/register";
import { verifyEmail, resendVerification } from "@/modules/auth/services/verify-otp";
import { LoginForm } from "@/modules/auth/components/LoginForm";
import { RegisterForm } from "@/modules/auth/components/RegisterForm";
import { VerifyOtpForm } from "@/modules/auth/components/VerifyOtpForm";
import { ResetPasswordForm } from "@/modules/auth/components/ResetPasswordForm";
import { passwordResetStore } from "@/modules/auth/store/auth.store";

const USER = {
  id: 1,
  email: "sara@example.test",
  name: "Sara",
  phone: "01012345678",
  systemRole: "customer" as const,
  emailVerified: true,
  createdAt: "2026-12-04T00:00:00.000Z",
};

function renderWithQuery(ui: React.ReactElement) {
  return render(<QueryClientProvider client={makeQueryClient()}>{ui}</QueryClientProvider>);
}

function setUrl(search: string) {
  window.history.replaceState({}, "", `/${search}`);
}

beforeEach(() => {
  vi.clearAllMocks();
  passwordResetStore.clear();
  setUrl("");
});

describe("LoginForm", () => {
  async function submitLogin(email = "sara@example.test", password = "Str0ng!Pass") {
    const user = userEvent.setup();
    await user.type(screen.getByLabelText("البريد الإلكتروني"), email);
    await user.type(screen.getByLabelText("كلمة المرور"), password);
    await user.click(screen.getByRole("button", { name: "تسجيل الدخول" }));
  }

  it("has no Google button and no Remember me checkbox", () => {
    renderWithQuery(<LoginForm />);

    expect(screen.queryByText(/Google/)).not.toBeInTheDocument();
    expect(screen.queryByRole("checkbox")).not.toBeInTheDocument();
  });

  it("redirects to the safe next URL after login", async () => {
    vi.mocked(loginUser).mockResolvedValue({ user: USER });
    setUrl("?next=/checkout");
    renderWithQuery(<LoginForm />);

    await submitLogin();

    await waitFor(() => expect(router.replace).toHaveBeenCalledWith("/checkout"));
  });

  it("ignores an external next URL", async () => {
    vi.mocked(loginUser).mockResolvedValue({ user: USER });
    setUrl("?next=//evil.example");
    renderWithQuery(<LoginForm />);

    await submitLogin();

    await waitFor(() => expect(router.replace).toHaveBeenCalledWith("/profile"));
  });

  it("shows the generic credentials error and keeps the email", async () => {
    vi.mocked(loginUser).mockRejectedValue(new ApiError(401, "INVALID_CREDENTIALS", "x"));
    renderWithQuery(<LoginForm />);

    await submitLogin();

    expect(await screen.findByRole("alert")).toHaveTextContent("البريد الإلكتروني أو كلمة المرور غير صحيحة");
    expect(screen.getByLabelText("البريد الإلكتروني")).toHaveValue("sara@example.test");
  });

  it("sends unverified users to the OTP page and requests a new code", async () => {
    vi.mocked(loginUser).mockRejectedValue(new ApiError(403, "EMAIL_NOT_VERIFIED", "x"));
    vi.mocked(resendVerification).mockResolvedValue({ message: "ok" });
    renderWithQuery(<LoginForm />);

    await submitLogin();

    await waitFor(() => expect(router.push).toHaveBeenCalledWith("/verify-otp?flow=register&email=sara%40example.test"));
    expect(resendVerification).toHaveBeenCalledWith({ email: "sara@example.test" }, expect.any(String));
  });
});

describe("RegisterForm", () => {
  async function fillValidForm() {
    const user = userEvent.setup();
    await user.type(screen.getByLabelText("الاسم بالكامل"), "Sara Ahmed");
    await user.type(screen.getByLabelText("البريد الإلكتروني"), "sara@example.test");
    await user.type(screen.getByLabelText("رقم الموبايل"), "01012345678");
    await user.type(screen.getByLabelText("كلمة المرور"), "Str0ng!Pass");
    await user.type(screen.getByLabelText("تأكيد كلمة المرور"), "Str0ng!Pass");
    return user;
  }

  it("requires accepting the terms (unchecked by default)", async () => {
    renderWithQuery(<RegisterForm />);
    const user = await fillValidForm();

    expect(screen.getByRole("checkbox")).not.toBeChecked();
    await user.click(screen.getByRole("button", { name: "إنشاء الحساب وإرسال رمز التحقق" }));

    expect(await screen.findByText("يرجى الموافقة على الشروط والأحكام للمتابعة")).toBeInTheDocument();
    expect(registerUser).not.toHaveBeenCalled();
  });

  it("navigates to the OTP page after registering (email only in the URL)", async () => {
    vi.mocked(registerUser).mockResolvedValue({ user: { ...USER, emailVerified: false }, verificationRequired: true });
    renderWithQuery(<RegisterForm />);
    const user = await fillValidForm();
    await user.click(screen.getByRole("checkbox"));
    await user.click(screen.getByRole("button", { name: "إنشاء الحساب وإرسال رمز التحقق" }));

    await waitFor(() => expect(router.push).toHaveBeenCalledWith("/verify-otp?flow=register&email=sara%40example.test"));
    expect(registerUser).toHaveBeenCalledWith({ name: "Sara Ahmed", email: "sara@example.test", phone: "01012345678", password: "Str0ng!Pass" });
  });

  it("shows API validation errors under the matching fields", async () => {
    vi.mocked(registerUser).mockRejectedValue(
      new ApiError(400, "VALIDATION_FAILED", "x", { details: [{ field: "phone", messages: ["phone must be a number string"] }] }),
    );
    renderWithQuery(<RegisterForm />);
    const user = await fillValidForm();
    await user.click(screen.getByRole("checkbox"));
    await user.click(screen.getByRole("button", { name: "إنشاء الحساب وإرسال رمز التحقق" }));

    expect(await screen.findByText("رقم الموبايل غير صحيح")).toBeInTheDocument();
  });

  it("rejects a weak password before calling the API", async () => {
    renderWithQuery(<RegisterForm />);
    const user = userEvent.setup();
    await user.type(screen.getByLabelText("كلمة المرور"), "weak");
    await user.click(screen.getByRole("button", { name: "إنشاء الحساب وإرسال رمز التحقق" }));

    expect(registerUser).not.toHaveBeenCalled();
    expect(screen.getAllByText(/حرفاً إنجليزياً كبيراً وصغيراً/).length).toBeGreaterThan(0);
  });
});

describe("VerifyOtpForm", () => {
  it("signs in with the right code (register flow)", async () => {
    vi.mocked(verifyEmail).mockResolvedValue({ user: USER });
    setUrl("?flow=register&email=sara%40example.test");
    renderWithQuery(<VerifyOtpForm />);
    const user = userEvent.setup();

    await user.click(await screen.findByLabelText("رقم التحقق 1"));
    await user.keyboard("123456");
    await user.click(screen.getByRole("button", { name: "تأكيد الرمز والمتابعة" }));

    await waitFor(() => expect(router.replace).toHaveBeenCalledWith("/profile"));
    expect(verifyEmail).toHaveBeenCalledWith({ email: "sara@example.test", otp: "123456" });
  });

  it("explains a locked code and allows requesting a new one immediately", async () => {
    vi.mocked(verifyEmail).mockRejectedValue(new ApiError(403, "OTP_LOCKED", "x"));
    setUrl("?flow=register&email=sara%40example.test");
    renderWithQuery(<VerifyOtpForm />);
    const user = userEvent.setup();

    await user.click(await screen.findByLabelText("رقم التحقق 1"));
    await user.keyboard("000000");
    await user.click(screen.getByRole("button", { name: "تأكيد الرمز والمتابعة" }));

    expect(await screen.findByText(/تم تجاوز عدد المحاولات/)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "إعادة إرسال رمز التحقق الآن" })).toBeEnabled();
  });

  it("keeps the reset code in memory only and moves to the reset page (reset flow)", async () => {
    setUrl("?flow=reset&email=sara%40example.test");
    renderWithQuery(<VerifyOtpForm />);
    const user = userEvent.setup();

    await user.click(await screen.findByLabelText("رقم التحقق 1"));
    await user.keyboard("654321");
    await user.click(screen.getByRole("button", { name: "تأكيد الرمز والمتابعة" }));

    expect(router.push).toHaveBeenCalledWith("/reset-password");
    expect(passwordResetStore.get()).toEqual({ email: "sara@example.test", otp: "654321" });
    expect(window.localStorage.length).toBe(0);
    expect(window.sessionStorage.length).toBe(0);
  });

  it("asks to start over when no email is given", async () => {
    renderWithQuery(<VerifyOtpForm />);

    expect(await screen.findByRole("alert")).toHaveTextContent("ابدئي الخطوة من جديد");
  });
});

describe("ResetPasswordForm", () => {
  it("asks to start over when the OTP step state is missing (e.g. after reload)", async () => {
    renderWithQuery(<ResetPasswordForm />);

    expect(await screen.findByRole("alert")).toHaveTextContent("انتهت صلاحية خطوة استعادة كلمة المرور");
    expect(screen.getByRole("link", { name: "استعادة كلمة المرور" })).toHaveAttribute("href", "/forgot-password");
  });
});
