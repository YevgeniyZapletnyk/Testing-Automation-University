import { test, expect } from "../fixtures/internet";
test("B1 - нова вкладка", async ({ page, ui }) => {
  await ui.open("/windows");
  const child = await ui.openWindow();
  await expect.poll(() => child.url()).toMatch(/\/windows\/new$/);
  await expect(child.heading).toHaveText("New Window");
  await child.close();
  await expect(ui.heading).toHaveText("Opening a new window");
});
test("B2 - редактор у фреймі", async ({ page, ui }) => {
  await ui.open("/iframe");
  const editor = ui.editor;
  await expect(editor).toBeEditable();
  await editor.fill("Текст, уведений автотестом. Варіант 2.");
  await expect(editor).toHaveText("Текст, уведений автотестом. Варіант 2.");
});
test("B3 - динамічний вміст", async ({ page, ui }) => {
  await ui.open("/dynamic_loading/2");
  await expect(ui.finish).toHaveCount(0);
  await ui.start.click();
  await expect(ui.finish).toBeVisible({ timeout: 15000 });
  await expect(ui.finish).toHaveText("Hello World!");
  await expect(ui.loading).toBeHidden();
});
