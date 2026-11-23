import { test, expect } from '@playwright/test';
test.beforeEach(async ({ page }) => {
  await page.goto('/tables');
});
test('T1 - чотири рядки', async ({ page }) => {
  await expect(page.locator('#table1 tbody tr')).toHaveCount(4);
});
test('T2 - рядок Conway', async ({ page }) => {
  const row = page.locator('#table1 tbody tr').filter({ hasText: 'Conway' });
  await expect(row).toHaveCount(1);
  await expect(row.locator('td').nth(2)).toHaveText('tconway@earthlink.net');
  await expect(row.locator('td').nth(3)).toHaveText('$50.00');
});
test('T3 - сортування прізвищ', async ({ page }) => {
  const names = page.locator('#table1 tbody tr td:first-child');
  await expect(names).toHaveCount(4);
  const expected = (await names.allTextContents()).map((s) => s.trim()).sort();
  await page
    .locator('#table1')
    .getByRole('columnheader', { name: 'Last Name' })
    .click();
  await expect(names).toHaveText(expected);
  await page
    .locator('#table1')
    .getByRole('columnheader', { name: 'Last Name' })
    .click();
  await expect(names).toHaveText([...expected].reverse());
});
test('T4 - сума 251.00', async ({ page }) => {
  const cells = page.locator('#table1 tbody tr td:nth-child(4)');
  await expect(cells).toHaveCount(4);
  await expect
    .poll(async () =>
      (await cells.allTextContents()).reduce(
        (sum, value) => sum + Number(value.replace('$', '')),
        0,
      ),
    )
    .toBe(251);
});
