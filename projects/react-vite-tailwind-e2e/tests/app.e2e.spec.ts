import { expect, test, type Page } from "@playwright/test";

const fillValidRun = async (page: Page) => {
  await page.getByLabel("Tester Name").fill("Ayush Gupta");
  await page.getByLabel("Build Reference").fill("REL-024");
  await page.getByLabel("Target Environment").selectOption("production-mirror");
  await page.getByLabel("Suite Focus").selectOption("visual-regression");
  await page
    .getByLabel("Notes")
    .fill("Capture both the passing state and the intentional failure state for the KT.");
};

test.describe("Orbit QA Command Deck", () => {
  test("submits a successful dry run and captures a screenshot", async ({ page }, testInfo) => {
    await page.goto("/");

    await fillValidRun(page);
    await page.getByRole("button", { name: "Launch Dry Run" }).click();

    await expect(page.getByText("Dry run queued successfully")).toBeVisible();
    await expect(page.getByTestId("summary-card")).toContainText("REL-024");
    await expect(page.getByTestId("summary-card")).toContainText("Artifacts enabled");

    await page.screenshot({
      path: testInfo.outputPath("orbit-command-deck-success.png"),
      fullPage: true,
    });
  });

  test("shows accessible validation feedback when required fields are missing", async ({ page }) => {
    await page.goto("/");

    await page.getByRole("button", { name: "Launch Dry Run" }).click();

    await expect(page.getByRole("alert")).toContainText("Validation issues detected");
    await expect(page.getByText("Tester name is required.")).toBeVisible();
    await expect(page.getByText("Build reference is required.")).toBeVisible();
    await expect(page.getByText("Suite focus is required.")).toBeVisible();
  });

  test("captures a deterministic service outage scenario for error reporting", async ({ page }) => {
    await page.goto("/");

    await fillValidRun(page);
    await page.getByLabel("Simulate API outage").check();
    await page.getByRole("button", { name: "Launch Dry Run" }).click();

    await expect(page.getByRole("alert")).toContainText("Submission failed gracefully");
    await expect(page.getByTestId("activity-log")).toContainText("Simulated API outage");
    await expect(page.getByTestId("summary-card")).not.toContainText("REL-024");
  });
});
