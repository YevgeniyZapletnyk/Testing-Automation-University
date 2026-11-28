import { test, expect } from "../fixtures/internet";
test("V1 - початковий стан і серія виборів dropdown", async ({
  page,
  ui,
}, info) => {
  await ui.open("/dropdown");
  const dropdown = ui.dropdown;
  await expect(dropdown).toHaveValue("");
  await expect(ui.options).toHaveCount(3);
  await expect(ui.selectedOption).toHaveText("Please select an option");
  await expect(ui.selectedOption).toBeDisabled();
  for (const value of ["1", "2", "1", "1", "2"]) {
    await dropdown.selectOption(value);
    await expect(dropdown).toHaveValue(value);
    await expect(ui.selectedOption).toHaveText(`Option ${value}`);
  }
  await page.screenshot({ path: info.outputPath("dropdown.png") });
});
test("V2 - початковий стан і серія дій checkboxes", async ({
  page,
  ui,
}, info) => {
  await ui.open("/checkboxes");
  const boxes = ui.boxes;
  await expect(boxes).toHaveCount(2);
  await expect(ui.firstBox).not.toBeChecked();
  await expect(ui.secondBox).toBeChecked();
  for (const [first, second] of [
    [true, false],
    [true, false],
    [false, true],
    [false, false],
    [true, true],
  ]) {
    await ui.firstBox.setChecked(first);
    await ui.secondBox.setChecked(second);
    await expect(ui.firstBox).toBeChecked({ checked: first });
    await expect(ui.secondBox).toBeChecked({ checked: second });
  }
  await page.screenshot({ path: info.outputPath("checkboxes.png") });
});
