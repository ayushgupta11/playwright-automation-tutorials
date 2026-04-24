import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  retries: 1,
  use: {
    baseURL: "http://127.0.0.1:4401",
    trace: "on-first-retry",
    screenshot: "only-on-failure",
    video: "retain-on-failure",
  },
  webServer: {
    command: "node server.mjs",
    port: 4401,
    reuseExistingServer: !process.env.CI,
    timeout: 60_000,
  },
  reporter: [
    ["list"],
    ["html", { open: "never", outputFolder: "playwright-report" }],
  ],
  projects: [
    {
      name: "setup",
      testMatch: /auth\.setup\.ts/,
    },
    {
      name: "chromium-desktop",
      use: {
        ...devices["Desktop Chrome"],
        storageState: "playwright/.auth/demo-user.json",
      },
      dependencies: ["setup"],
      testIgnore: [/auth\.setup\.ts/, /api\.spec\.ts/],
    },
    {
      name: "firefox-desktop",
      use: {
        ...devices["Desktop Firefox"],
        storageState: "playwright/.auth/demo-user.json",
      },
      dependencies: ["setup"],
      testIgnore: [/auth\.setup\.ts/, /api\.spec\.ts/],
    },
    {
      name: "mobile-webkit",
      use: {
        ...devices["iPhone 13"],
        storageState: "playwright/.auth/demo-user.json",
      },
      dependencies: ["setup"],
      testIgnore: [/auth\.setup\.ts/, /api\.spec\.ts/],
    },
    {
      name: "api",
      testMatch: /api\.spec\.ts/,
    },
  ],
});

