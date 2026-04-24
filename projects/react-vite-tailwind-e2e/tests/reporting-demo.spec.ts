import { expect, test } from "@playwright/test";

test("intentionally fails to generate screenshot, trace, video, and HTML report artifacts @failure-demo", async ({
  page,
}) => {
  await page.goto("/");

  await page.getByLabel("Tester Name").fill("Ayush Gupta");
  await page.getByLabel("Build Reference").fill("REL-099");
  await page.getByLabel("Suite Focus").selectOption("smoke");
  await page.getByLabel("Simulate API outage").check();
  await page.getByRole("button", { name: "Launch Dry Run" }).click();

  await expect(page.getByText("Dry run queued successfully")).toBeVisible();
});

