import { expect, test } from "@playwright/test";

// Smoke journeys over the current static storefront (mock data, no backend yet).
// Extend these when pages are connected to the API; assert on behavior, not on mock prices.

test.describe("storefront smoke", () => {
  test("homepage renders in Arabic RTL", async ({ page }) => {
    await page.goto("/");

    await expect(page.locator("html")).toHaveAttribute("lang", "ar");
    await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
    await expect(page).toHaveTitle(/DAFA/);

    // next/font self-hosts Noto Sans Arabic and exposes it through --font-noto-arabic.
    const bodyFont = await page.evaluate(() => getComputedStyle(document.body).fontFamily);
    expect(bodyFont).toMatch(/Noto[ _]Sans[ _]Arabic/);
  });

  test("shop page lists boxes", async ({ page }) => {
    await page.goto("/shop");

    await expect(page.getByRole("heading", { level: 1, name: "تسوقي البوكسات" })).toBeVisible();
  });

  test("box details: add to cart shows a confirmation without icons", async ({ page }) => {
    await page.goto("/shop/essential-box");

    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await page.getByRole("button", { name: /أضيفي للسلة/ }).click();

    const confirmation = page.getByRole("button", { name: /تمت الإضافة/ });
    await expect(confirmation).toBeVisible();
    await expect(confirmation.locator("svg")).toHaveCount(0);
  });

  test("legacy URLs redirect to the canonical pages", async ({ page }) => {
    await page.goto("/boxes/essential-box");
    await expect(page).toHaveURL(/\/shop\/essential-box$/);

    await page.goto("/auth/login");
    await expect(page).toHaveURL(/\/login$/);
  });

  test("OTP page accepts typed digits", async ({ page }) => {
    await page.goto("/verify-otp?flow=register&email=sara%40example.test");

    const firstBox = page.getByLabel("رقم التحقق 1");
    await firstBox.click();
    await page.keyboard.type("123456");

    await expect(page.getByLabel("رقم التحقق 6")).toHaveValue("6");
  });
});
