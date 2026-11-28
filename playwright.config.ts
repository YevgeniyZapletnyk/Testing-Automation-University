import { defineConfig, devices } from "@playwright/test";
export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  workers: 4,
  retries: 0,
  timeout: 45000,
  expect: { timeout: 10000 },
  reporter: [
    ["list"],
    ["html", { open: "never" }],
    [
      "json",
      { outputFile: process.env.RESULT_FILE || "evidence/results.json" },
    ],
  ],
  use: {
    baseURL: "https://www.saucedemo.com",
    testIdAttribute: "data-test",
    actionTimeout: 15000,
    screenshot: "only-on-failure",
    trace: "off",
  },
  projects: [
    { name: "setup", testMatch: /auth.setup.ts/ },
    {
      name: "chromium",
      testMatch: /swag\/.*spec.ts/,
      use: {
        ...devices["Desktop Chrome"],
        storageState: ".auth/standard.json",
      },
      dependencies: ["setup"],
    },
    {
      name: "the-internet",
      testMatch: /internet\/.*spec.ts/,
      use: {
        ...devices["Desktop Chrome"],
        baseURL: "https://the-internet.herokuapp.com",
      },
    },
  ],
});
