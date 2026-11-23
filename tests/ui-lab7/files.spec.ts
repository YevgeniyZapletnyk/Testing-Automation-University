import { test, expect } from '@playwright/test';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
test('A1 - вивантаження файлу', async ({ page }) => {
  await page.goto('/upload');
  await page
    .locator('#file-upload')
    .setInputFiles(
      fileURLToPath(new URL('./files/upload-sample.txt', import.meta.url)),
    );
  await page.locator('#file-submit').click();
  await expect(page.locator('h3')).toHaveText('File Uploaded!');
  await expect(page.locator('#uploaded-files')).toHaveText('upload-sample.txt');
});
test('A2 - завантаження непорожнього файлу', async ({ page }, info) => {
  await page.goto('/download');
  const link = page.locator('a[href^="download/"]').first();
  await expect(link).toBeVisible();
  const pending = page.waitForEvent('download');
  await link.click();
  const download = await pending;
  await expect.poll(() => download.suggestedFilename()).not.toBe('');
  const target = info.outputPath(path.basename(download.suggestedFilename()));
  await download.saveAs(target);
  await expect
    .poll(() => (fs.existsSync(target) ? fs.statSync(target).size : 0))
    .toBeGreaterThan(0);
  await info.attach('download-info', {
    body: JSON.stringify({
      name: download.suggestedFilename(),
      bytes: fs.statSync(target).size,
    }),
    contentType: 'application/json',
  });
});
