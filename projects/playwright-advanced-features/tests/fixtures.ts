import { expect, type Page, test as base } from "@playwright/test";

class DashboardPage {
  constructor(private readonly page: Page) {}

  async goto() {
    await this.page.goto("/dashboard.html");
    await expect(this.page.getByRole("heading", { name: "Release Radar" })).toBeVisible();
  }

  get greeting() {
    return this.page.getByTestId("greeting");
  }

  get blockerMetric() {
    return this.page.getByTestId("metric-blockers");
  }

  get sourceBadge() {
    return this.page.getByTestId("data-source");
  }
}

type Fixtures = {
  dashboardPage: DashboardPage;
};

export const test = base.extend<Fixtures>({
  dashboardPage: async ({ page }, use) => {
    const dashboardPage = new DashboardPage(page);
    await dashboardPage.goto();
    await use(dashboardPage);
  },
});

export { expect } from "@playwright/test";
