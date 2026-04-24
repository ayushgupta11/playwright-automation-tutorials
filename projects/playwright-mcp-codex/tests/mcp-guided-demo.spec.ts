import { expect, test } from "@playwright/test";

test.describe("Agent Assist Queue", () => {
  test("queues a blocker task and updates the ready-state metrics", async ({ page }) => {
    await page.goto("/");

    await page.getByLabel("Task title").fill("Record trace walkthrough");
    await page.getByLabel("Priority").selectOption("blocker");
    await page.getByLabel("Owner").selectOption("Ayush Gupta");
    await page.getByRole("button", { name: "Queue task" }).click();

    await expect(page.getByTestId("task-list")).toContainText("Record trace walkthrough");
    await expect(page.getByTestId("task-list")).toContainText("Ayush Gupta");
    await expect(page.getByTestId("blocker-count")).toHaveText("2");
  });

  test("filters the queue to demo-ready tasks", async ({ page }) => {
    await page.goto("/");

    await page.getByRole("button", { name: "Ready for demo" }).click();

    await expect(page.getByTestId("task-list")).toContainText("Verify MCP screenshot handoff");
    await expect(page.getByTestId("task-list")).toContainText("Prepare live todo walkthrough");
    await expect(page.getByTestId("task-list")).not.toContainText(
      "Align KT prompts with safe production guardrails",
    );
  });
});

