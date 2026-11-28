import { test, expect } from "../fixtures/internet";
test("F1 - вибір Option 2", async ({ page, ui }) => {
  await ui.open("/dropdown");
  const dropdown = ui.dropdown;
  await dropdown.selectOption("2");
  await expect(dropdown).toHaveValue("2");
  await expect(ui.selectedOption).toHaveText("Option 2");
});
test("F2 - встановлення станів прапорців", async ({ page, ui }) => {
  await ui.open("/checkboxes");
  const boxes = ui.boxes;
  await expect(boxes).toHaveCount(2);
  await ui.firstBox.check();
  await ui.secondBox.uncheck();
  await expect(ui.firstBox).toBeChecked();
  await expect(ui.secondBox).not.toBeChecked();
});
test("F3 - повзунок 1.5", async ({ page, ui }) => {
  await ui.open("/horizontal_slider");
  const slider = ui.slider;
  await slider.focus();
  await slider.press("Home");
  for (let i = 0; i < 3; i++) await slider.press("ArrowRight");
  await expect(slider).toHaveValue("1.5");
  await expect(ui.range).toHaveText("1.5");
});
