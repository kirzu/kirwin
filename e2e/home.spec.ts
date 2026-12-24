import { test, expect } from "@playwright/test";

/**
 * Smoke tests for the homepage.
 *
 * These checks assert the two supported locales render and that the
 * language switcher (rendered as a pair of links) navigates between
 * them. They are deliberately light: a single heading + a switcher
 * hop is enough to prove the i18n pipeline and the locale middleware
 * are both alive end-to-end.
 */

test.describe("Home page", () => {
  test("renders the en homepage", async ({ page }) => {
    await page.goto("/en");
    // The first screen leads directly to the scheduler and exposes both fees.
    await expect(page.getByTestId("home-hero-booking-cta")).toHaveAttribute(
      "href",
      "/en/bookings#booking-scheduler",
    );
    await expect(page.getByTestId("home-package-cta")).toHaveAttribute(
      "href",
      "/en/bookings#package-prices",
    );
    await expect(page.getByTestId("home-quick-prices")).toContainText(
      "HK$1,400",
    );
    await expect(page.getByTestId("home-quick-prices")).toContainText(
      "HK$1,690",
    );
    await expect(page.getByTestId("home-pricing")).toHaveCount(0);
    // Courses stay reachable via the nav and the quiet course-interest note.
    await expect(page.locator('a[href="/en/courses"]').first()).toBeVisible();
    await expect(
      page.locator('[data-testid="home-course-interest-cta"]'),
    ).toHaveAttribute("href", "/en/contact");
    // Body should mention the English hero subtitle somewhere on the page.
    await expect(page.locator("body")).toContainText(
      "Therapeutic bodywork in Wan Chai",
    );
  });

  test("renders the zh-Hant homepage", async ({ page }) => {
    await page.goto("/zh-Hant");
    await expect(page.getByTestId("home-hero-booking-cta")).toHaveAttribute(
      "href",
      "/zh-Hant/bookings#booking-scheduler",
    );
    await expect(page.getByTestId("home-quick-prices")).toContainText(
      "HK$1,400",
    );
    await expect(page.locator('a[href="/zh-Hant/courses"]').first()).toBeVisible();
    // Any non-empty Chinese content proves the zh-Hant catalogue rendered.
    const bodyText = await page.locator("body").innerText();
    expect(bodyText).toMatch(/[一-鿿]/);
  });

  test("language switcher navigates between locales", async ({ page }) => {
    await page.goto("/en");
    const zhLink = page.getByRole("link", { name: "繁體中文" });
    await expect(zhLink).toBeVisible();
    await zhLink.click();
    await expect(page).toHaveURL(/\/zh-Hant(\/|$)/);
    // Once on the zh-Hant home we should still see the booking CTA.
    await expect(page.getByTestId("home-hero-booking-cta")).toHaveAttribute(
      "href",
      "/zh-Hant/bookings#booking-scheduler",
    );
  });

  test("hero booking action lands on the scheduler", async ({ page }) => {
    await page.goto("/en");

    await page.getByTestId("home-hero-booking-cta").click();
    await page.waitForURL(/\/en\/bookings#booking-scheduler$/, {
      timeout: 10_000,
    });
    await expect(page.getByTestId("bookings-cliniko-iframe")).toBeVisible();
  });

  test("package action lands beside the booking price options", async ({
    page,
  }) => {
    await page.goto("/en");

    await page.getByTestId("home-package-cta").click();
    await page.waitForURL(/\/en\/bookings#package-prices$/, {
      timeout: 10_000,
    });
    await expect(page.getByTestId("bookings-quick-packages")).toBeVisible();
    await expect(page.getByTestId("bookings-quick-prices")).toBeVisible();
  });
});
