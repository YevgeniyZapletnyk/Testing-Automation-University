import { defineConfig, devices } from '@playwright/test';
const ci = !!process.env.CI;
const shard = process.env.SHARD_ID || 'local';
export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: ci,
  workers: ci ? 2 : 4,
  retries: ci ? 1 : 0,
  timeout: 45000,
  globalTimeout: 600000,
  expect: { timeout: 10000 },
  metadata: { shard, diagnostic: process.env.INJECT_FAILURE === '1' },
  outputDir: process.env.TEST_OUTPUT || 'test-results',
  reporter: [
    ['list'],
    ['html', { outputFolder: process.env.HTML_DIR || 'playwright-report', open: 'never' }],
    ['json', { outputFile: process.env.RESULT_FILE || 'evidence/results.json' }],
    ['blob', { outputDir: process.env.BLOB_DIR || 'blob-report' }],
    ['allure-playwright', { resultsDir: process.env.ALLURE_DIR || 'allure-results', detail: true }],
  ],
  use: {
    baseURL: 'https://www.saucedemo.com',
    testIdAttribute: 'data-test',
    actionTimeout: 15000,
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'setup', testMatch: /auth.setup.ts/ },
    {
      name: 'chromium', testMatch: /swag\/.*spec.ts/,
      use: { ...devices['Desktop Chrome'], storageState: `.auth/standard-${shard}.json` },
      dependencies: ['setup'],
    },
    {
      name: 'the-internet', testMatch: /internet\/.*spec.ts/,
      use: { ...devices['Desktop Chrome'], baseURL: 'https://the-internet.herokuapp.com' },
    },
  ],
});
