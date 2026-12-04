import { expect, test, type Page, type Route } from "@playwright/test";

// Auth journeys against the documented API contract (docs-hub/specs/authentication.md), mocked in the
// browser with page.route. Real-backend verification is done in manual QA against the Docker stack.

const USER = {
  id: 1,
  email: "sara@example.test",
  name: "Sara",
  phone: "01012345678",
  systemRole: "customer",
  emailVerified: true,
  createdAt: "2026-12-04T00:00:00.000Z",
};
const SESSION_COOKIE = "session=1; Path=/; HttpOnly; SameSite=Lax";
const CLEAR_SESSION_COOKIE = "session=; Path=/; Max-Age=0; HttpOnly; SameSite=Lax";

function ok(route: Route, data: unknown, setCookie?: string) {
  return route.fulfill({
    status: 200,
    contentType: "application/json",
    headers: setCookie ? { "set-cookie": setCookie } : {},
    body: JSON.stringify({ success: true, data }),
  });
}

function fail(route: Route, status: number, code: string) {
  return route.fulfill({
    status,
    contentType: "application/json",
    body: JSON.stringify({ success: false, error: { code, message: code, correlationId: "e2e" } }),
  });
}

async function typeOtp(page: Page, code: string) {
  await page.getByLabel("رقم التحقق 1").click();
  await page.keyboard.type(code);
}

test.beforeEach(async ({ page }) => {
  // Signed out by default; individual tests override routes (last registered wins).
  await page.route("**/api/user/me", (route) => fail(route, 401, "NOT_AUTHENTICATED"));
  await page.route("**/api/auth/refresh", (route) => fail(route, 401, "NOT_AUTHENTICATED"));
});

test("register, verify the email code and land signed in on the profile", async ({ page }) => {
  let verified = false;
  await page.route("**/api/auth/register", (route) =>
    route.fulfill({
      status: 201,
      contentType: "application/json",
      body: JSON.stringify({ success: true, data: { user: { ...USER, emailVerified: false }, verificationRequired: true } }),
    }),
  );
  await page.route("**/api/auth/verify-email", (route) => {
    verified = true;
    return ok(route, { user: USER }, SESSION_COOKIE);
  });
  await page.route("**/api/user/me", (route) => (verified ? ok(route, USER) : fail(route, 401, "NOT_AUTHENTICATED")));

  await page.goto("/register");
  await page.getByLabel("الاسم بالكامل").fill("Sara Ahmed");
  await page.getByLabel("البريد الإلكتروني").fill(USER.email);
  await page.getByLabel("رقم الموبايل").fill(USER.phone);
  await page.getByLabel("كلمة المرور", { exact: true }).fill("Str0ng!Pass");
  await page.getByLabel("تأكيد كلمة المرور").fill("Str0ng!Pass");
  await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: "إنشاء الحساب وإرسال رمز التحقق" }).click();

  await expect(page).toHaveURL(/\/verify-otp\?flow=register&email=sara%40example\.test$/);
  await typeOtp(page, "123456");
  await page.getByRole("button", { name: "تأكيد الرمز والمتابعة" }).click();

  await expect(page).toHaveURL(/\/profile$/);
  expect(page.url()).not.toContain("123456");
});

test("login with an unverified email goes to the OTP page and sends a new code", async ({ page }) => {
  let resent = false;
  await page.route("**/api/auth/login", (route) => fail(route, 403, "EMAIL_NOT_VERIFIED"));
  await page.route("**/api/auth/resend-verification", (route) => {
    resent = true;
    return ok(route, { message: "sent" });
  });

  await page.goto("/login");
  await page.getByLabel("البريد الإلكتروني").fill(USER.email);
  await page.getByLabel("كلمة المرور", { exact: true }).fill("Str0ng!Pass");
  await page.getByRole("button", { name: "تسجيل الدخول" }).click();

  await expect(page).toHaveURL(/\/verify-otp\?flow=register&email=sara%40example\.test$/);
  await expect.poll(() => resent).toBe(true);
});

test("wrong credentials show the generic error and keep the email", async ({ page }) => {
  await page.route("**/api/auth/login", (route) => fail(route, 401, "INVALID_CREDENTIALS"));

  await page.goto("/login");
  await page.getByLabel("البريد الإلكتروني").fill(USER.email);
  await page.getByLabel("كلمة المرور", { exact: true }).fill("wrong");
  await page.getByRole("button", { name: "تسجيل الدخول" }).click();

  // Scoped to the form: Next.js also renders a route announcer with role="alert".
  await expect(page.locator("form").getByRole("alert")).toContainText("البريد الإلكتروني أو كلمة المرور غير صحيحة");
  await expect(page.getByLabel("البريد الإلكتروني")).toHaveValue(USER.email);
});

test("forgot password, enter the code, set a new password, then sign in", async ({ page }) => {
  let resetBody: unknown;
  await page.route("**/api/auth/forget-password", (route) => ok(route, { message: "sent" }));
  await page.route("**/api/auth/reset-password", (route) => {
    resetBody = route.request().postDataJSON();
    return ok(route, { message: "done" }, CLEAR_SESSION_COOKIE);
  });

  await page.goto("/forgot-password");
  await page.getByLabel("البريد الإلكتروني المسجّل").fill(USER.email);
  await page.getByRole("button", { name: "إرسال رمز التحقق (OTP)" }).click();

  await expect(page).toHaveURL(/\/verify-otp\?flow=reset&email=sara%40example\.test$/);
  await typeOtp(page, "654321");
  await page.getByRole("button", { name: "تأكيد الرمز والمتابعة" }).click();

  await expect(page).toHaveURL(/\/reset-password$/);
  await page.getByLabel("كلمة المرور الجديدة", { exact: true }).fill("N3w!Passw0rd");
  await page.getByLabel("تأكيد كلمة المرور الجديدة").fill("N3w!Passw0rd");
  await page.getByRole("button", { name: "حفظ كلمة المرور الجديدة" }).click();

  await expect(page.getByText("تم تحديث كلمة المرور بنجاح!")).toBeVisible();
  expect(resetBody).toEqual({ email: USER.email, otp: "654321", newPassword: "N3w!Passw0rd" });
  expect(await page.evaluate(() => [localStorage.length, sessionStorage.length])).toEqual([0, 0]);
});

test("a wrong reset code sends the user back to the OTP step with an error", async ({ page }) => {
  await page.route("**/api/auth/forget-password", (route) => ok(route, { message: "sent" }));
  await page.route("**/api/auth/reset-password", (route) => fail(route, 401, "INVALID_OTP"));

  await page.goto("/forgot-password");
  await page.getByLabel("البريد الإلكتروني المسجّل").fill(USER.email);
  await page.getByRole("button", { name: "إرسال رمز التحقق (OTP)" }).click();
  await typeOtp(page, "000000");
  await page.getByRole("button", { name: "تأكيد الرمز والمتابعة" }).click();
  await page.getByLabel("كلمة المرور الجديدة", { exact: true }).fill("N3w!Passw0rd");
  await page.getByLabel("تأكيد كلمة المرور الجديدة").fill("N3w!Passw0rd");
  await page.getByRole("button", { name: "حفظ كلمة المرور الجديدة" }).click();

  await expect(page).toHaveURL(/\/verify-otp\?flow=reset&email=sara%40example\.test&error=otp$/);
  await expect(page.getByText("رمز التحقق غير صحيح أو منتهي الصلاحية")).toBeVisible();
});

test("protected pages redirect signed-out visitors to login with a return path", async ({ page }) => {
  await page.goto("/profile");

  await expect(page).toHaveURL(/\/login\?next=%2Fprofile$/);
});

test("logout clears the session and protected pages redirect again", async ({ page, context, baseURL }) => {
  let signedIn = true;
  await context.addCookies([{ name: "session", value: "1", url: baseURL!, httpOnly: true, sameSite: "Lax" }]);
  await page.route("**/api/user/me", (route) => (signedIn ? ok(route, USER) : fail(route, 401, "NOT_AUTHENTICATED")));
  await page.route("**/api/auth/logout", (route) => {
    signedIn = false;
    return route.fulfill({ status: 204, headers: { "set-cookie": CLEAR_SESSION_COOKIE } });
  });

  await page.goto("/profile");
  await page.getByRole("button", { name: "تسجيل الخروج", exact: true }).click();

  await expect(page).toHaveURL(/\/login$/);
  await page.goto("/profile");
  await expect(page).toHaveURL(/\/login\?next=%2Fprofile$/);
});

test("the navbar shows the account link only when signed in", async ({ page, isMobile }) => {
  test.skip(isMobile, "On mobile the account links live in the menu drawer");
  await page.goto("/");
  await expect(page.getByRole("link", { name: "دخول" })).toBeVisible();

  await page.route("**/api/user/me", (route) => ok(route, USER));
  await page.goto("/");
  await expect(page.getByRole("link", { name: "حسابي" })).toBeVisible();
  await expect(page.getByRole("link", { name: "دخول" })).toHaveCount(0);
});
