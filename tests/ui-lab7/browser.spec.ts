import { test, expect } from '@playwright/test';
test('B1 - нова вкладка', async ({ page, context }) => {
  await page.goto('/windows');
  const pending = context.waitForEvent('page');
  await page.getByRole('link', { name: 'Click Here', exact: true }).click();
  const child = await pending;
  await expect(child).toHaveURL(/\/windows\/new$/);
  await expect(child.locator('h3')).toHaveText('New Window');
  await child.close();
  await expect(page.locator('h3')).toHaveText('Opening a new window');
});
test('B2 - редактор у фреймі', async ({ page }) => {
  await page.goto('/iframe');
  const editor = page.frameLocator('#mce_0_ifr').locator('#tinymce');
  await expect(editor).toBeEditable();
  await editor.fill('Текст, уведений автотестом. Варіант 2.');
  await expect(editor).toHaveText('Текст, уведений автотестом. Варіант 2.');
});
test('B3 - динамічний вміст', async ({ page }) => {
  await page.goto('/dynamic_loading/2');
  await expect(page.locator('#finish')).toHaveCount(0);
  await page.getByRole('button', { name: 'Start', exact: true }).click();
  await expect(page.locator('#finish')).toBeVisible({ timeout: 15000 });
  await expect(page.locator('#finish')).toHaveText('Hello World!');
  await expect(page.locator('#loading')).toBeHidden();
});
