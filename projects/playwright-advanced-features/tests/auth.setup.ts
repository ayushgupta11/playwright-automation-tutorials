import { expect, test } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";

const authFile = path.join(process.cwd(), "playwright", ".auth", "demo-user.json");

test("authenticate demo user", async ({ page }) => {
  fs.mkdirSync(path.dirname(authFile), { recursive: true });

  await page.goto("/login.html");
  await page.getByLabel("Workspace").selectOption("release-war-room");
  await page.getByRole("button", { name: "Sign in as Demo User" }).click();

  await expect(page).toHaveURL(/dashboard\.html/);
  await expect(page.getByTestId("greeting")).toContainText("Demo User");

  await page.context().storageState({ path: authFile });
});
