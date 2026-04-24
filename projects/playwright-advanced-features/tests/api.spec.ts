import { expect, test } from "@playwright/test";

test("health endpoint responds with service metadata @api", async ({ request }) => {
  const response = await request.get("/api/health");

  expect(response.ok()).toBeTruthy();
  expect(await response.json()).toEqual({
    status: "ok",
    service: "advanced-playwright-demo",
  });
});
