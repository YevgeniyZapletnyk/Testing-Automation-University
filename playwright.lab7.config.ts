import { defineConfig, devices } from '@playwright/test';
export default defineConfig({
  testDir: './tests/ui-lab7',
  timeout: 45000,
  expect: { timeout: 10000 },
  outputDir: 'test-results/lab7',
  fullyParallel: true,
  workers: 2,
  retries: 0,
  reporter: [
    ['list'],
    ['html', { outputFolder: 'playwright-report/lab7', open: 'never' }],
    ['json', { outputFile: 'evidence/lab7/results.json' }],
  ],
  use: {
    baseURL: process.env.BASE_URL || 'https://the-internet.herokuapp.com',
    actionTimeout: 15000,
    trace: 'off',
    screenshot: 'only-on-failure',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});
