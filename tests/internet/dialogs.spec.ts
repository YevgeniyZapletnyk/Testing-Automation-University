import { test, expect } from "../fixtures/internet";
test.beforeEach(async ({ page, ui }) => {
  await ui.open("/javascript_alerts");
});
for (const scenario of [
  {
    id: "D1",
    button: "Alert",
    type: "alert",
    result: "You successfully clicked an alert",
  },
  {
    id: "D2",
    button: "Confirm",
    type: "confirm",
    result: "You clicked: Cancel",
  },
  {
    id: "D3",
    button: "Prompt",
    type: "prompt",
    result: "You entered: Варіант 2 - Євгеній",
  },
]) {
  test(`${scenario.id} - ${scenario.type}`, async ({ page, ui }) => {
    let dialogType = "";
    page.once("dialog", async (dialog) => {
      dialogType = dialog.type();
      if (scenario.type === "confirm") await dialog.dismiss();
      else
        await dialog.accept(
          scenario.type === "prompt" ? "Варіант 2 - Євгеній" : undefined,
        );
    });
    await ui.triggerDialog(scenario.button);
    await expect.poll(() => dialogType).toBe(scenario.type);
    await expect(ui.result).toHaveText(scenario.result);
  });
}
