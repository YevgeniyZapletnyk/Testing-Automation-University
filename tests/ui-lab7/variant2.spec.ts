import { test, expect } from '@playwright/test';
test('V1 - початковий стан і серія виборів dropdown', async ({
  page,
}, info) => {
  await page.goto('/dropdown');
  const dropdown = page.getByRole('combobox');
  await expect(dropdown).toHaveValue('');
  await expect(dropdown.locator('option')).toHaveCount(3);
  await expect(dropdown.locator('option:checked')).toHaveText(
    'Please select an option',
  );
  await expect(dropdown.locator('option:checked')).toBeDisabled();
  for (const value of ['1', '2', '1', '1', '2']) {
    await dropdown.selectOption(value);
    await expect(dropdown).toHaveValue(value);
    await expect(dropdown.locator('option:checked')).toHaveText(
      `Option ${value}`,
    );
  }
  await page.screenshot({ path: info.outputPath('dropdown.png') });
});
test('V2 - початковий стан і серія дій checkboxes', async ({ page }, info) => {
  await page.goto('/checkboxes');
  const boxes = page.getByRole('checkbox');
  await expect(boxes).toHaveCount(2);
  await expect(boxes.nth(0)).not.toBeChecked();
  await expect(boxes.nth(1)).toBeChecked();
  for (const [first, second] of [
    [true, false],
    [true, false],
    [false, true],
    [false, false],
    [true, true],
  ]) {
    await boxes.nth(0).setChecked(first);
    await boxes.nth(1).setChecked(second);
    await expect(boxes.nth(0)).toBeChecked({ checked: first });
    await expect(boxes.nth(1)).toBeChecked({ checked: second });
  }
  await page.screenshot({ path: info.outputPath('checkboxes.png') });
});
