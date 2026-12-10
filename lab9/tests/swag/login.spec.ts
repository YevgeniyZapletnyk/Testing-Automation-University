import { test, expect } from "../fixtures";
test.use({ storageState: { cookies: [], origins: [] } });
for (const user of ["standard_user", "performance_glitch_user"])
  test("вхід " + user, { tag: user === 'standard_user' ? '@smoke' : '@regression' }, async ({ loginPage, catalog, page }) => {
    await loginPage.open();
    await loginPage.loginAs(user);
    await expect(page).toHaveURL(/inventory.html$/);
    await expect(catalog.cards).toHaveCount(6);
  });
test("заблокований користувач", async ({ loginPage, catalog, page }) => {
  await loginPage.open();
  await loginPage.loginAs("locked_out_user");
  await expect(loginPage.error).toContainText(/locked out/i);
  await expect(page).toHaveURL(/\/$/);
  await expect(catalog.container).toHaveCount(0);
});
test("порожні дані", async ({ loginPage, page }) => {
  await loginPage.open();
  await loginPage.loginAs("", "");
  await expect(loginPage.error).toContainText("Username is required");
  await expect(page).toHaveURL(/\/$/);
});
test("гість не має доступу до каталогу", async ({
  catalog,
  loginPage,
  page,
}) => {
  await catalog.open();
  await expect(page).toHaveURL(/\/$/);
  await expect(loginPage.submit).toBeVisible();
  await expect(catalog.container).toHaveCount(0);
});
