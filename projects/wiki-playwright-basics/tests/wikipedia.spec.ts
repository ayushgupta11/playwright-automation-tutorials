import { expect, test } from "@playwright/test";

test.describe("Wikipedia basics", () => {
  test("searches for an English article using resilient locators", async ({
    page,
  }) => {
    await test.step("Open the homepage and fill the search box", async () => {
      await page.goto("/");

      await expect(page).toHaveTitle(/Wikipedia/i);

      const searchInput = page.getByLabel("Search Wikipedia");
      await searchInput.fill("Software testing");
      await page.locator("#searchLanguage").selectOption("en");
    });

    await test.step("Submit the search and assert on the destination article", async () => {
      await page.locator("button[type='submit']").click();

      await expect(page).toHaveURL(/Software_testing/);
      await expect(
        page.getByRole("heading", { level: 1, name: "Software testing" }),
      ).toBeVisible();
      await expect(
        page.getByRole("link", { name: "Test automation" }),
      ).toBeVisible();
    });
  });

  test("switches language before searching to demonstrate control handling", async ({
    page,
  }) => {
    await page.goto("/");

    await page.locator("#searchLanguage").selectOption("de");

    const searchInput = page.getByLabel("Search Wikipedia");
    await searchInput.click();
    await searchInput.fill("Berlin");
    await page.keyboard.press("Enter");

    await expect(page).toHaveURL(/de\.wikipedia\.org/);
    await expect(
      page.getByRole("heading", { level: 1, name: "Berlin" }),
    ).toBeVisible();
  });

  test("navigates deeper into an article without using brittle waits", async ({
    page,
  }) => {
    await page.goto("/");
    await page.getByLabel("Search Wikipedia").fill("Software testing");
    await page.locator("button[type='submit']").click();

    await expect(
      page.getByRole("heading", { level: 1, name: "Software testing" }),
    ).toBeVisible();

    await page.getByRole("link", { name: "Test automation" }).first().click();

    await expect(page).toHaveURL(/Test_automation/);
    await expect(
      page.getByRole("heading", { level: 1, name: "Test automation" }),
    ).toBeVisible();
    await expect(page.locator("#mw-content-text")).toContainText("software");
  });
});
