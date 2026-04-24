import { expect, test } from "./fixtures";

test.describe.configure({ mode: "parallel" });

test("shows the authenticated dashboard with reused storage state @smoke", async ({
  dashboardPage,
}, testInfo) => {
  testInfo.annotations.push({
    type: "feature",
    description: "fixture + auth reuse",
  });

  await expect(dashboardPage.greeting).toContainText("Demo User");
  await expect(dashboardPage.blockerMetric).toHaveText("1");
  await expect(dashboardPage.sourceBadge).toHaveText("live");
});

test("mocks the metrics API to simulate a blocker spike @mock", async ({ page }, testInfo) => {
  testInfo.annotations.push({
    type: "feature",
    description: "route mocking",
  });

  await page.route("**/api/metrics", async (route) => {
    await route.fulfill({
      json: {
        source: "mock",
        blockers: 5,
        releasesToday: 1,
        flakyTests: 8,
        stability: "82%",
      },
    });
  });

  await page.goto("/dashboard.html");

  await expect(page.getByTestId("metric-blockers")).toHaveText("5");
  await expect(page.getByTestId("metric-flaky")).toHaveText("8");
  await expect(page.getByTestId("data-source")).toHaveText("mock");
});

