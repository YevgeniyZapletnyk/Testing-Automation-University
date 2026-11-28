import { test, expect } from "../fixtures/internet";
test.beforeEach(async ({ page, ui }) => {
  await ui.open("/tables");
});
test("T1 - чотири рядки", async ({ page, ui }) => {
  await expect(ui.rows).toHaveCount(4);
});
test("T2 - рядок Conway", async ({ page, ui }) => {
  const row = ui.conway;
  await expect(row).toHaveCount(1);
  await expect(ui.conwayEmail).toHaveText("tconway@earthlink.net");
  await expect(ui.conwayDue).toHaveText("$50.00");
});
test("T3 - сортування прізвищ", async ({ page, ui }) => {
  const names = ui.names;
  await expect(names).toHaveCount(4);
  const expected = (await names.allTextContents()).map((s) => s.trim()).sort();
  await ui.lastNameHeader.click();
  await expect(names).toHaveText(expected);
  await ui.lastNameHeader.click();
  await expect(names).toHaveText([...expected].reverse());
});
test("T4 - сума 251.00", async ({ page, ui }) => {
  const cells = ui.dues;
  await expect(cells).toHaveCount(4);
  await expect
    .poll(async () =>
      (await cells.allTextContents()).reduce(
        (sum, value) => sum + Number(value.replace("$", "")),
        0,
      ),
    )
    .toBe(251);
});
