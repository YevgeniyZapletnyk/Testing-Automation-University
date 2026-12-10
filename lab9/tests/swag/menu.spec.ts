import { test, expect } from "../fixtures";
test("M1: відкриття і закриття меню", async ({
  inventoryPage: p,
  page,
}, info) => {
  await expect(p.menu.panel).toHaveAttribute("aria-hidden", "true");
  await p.menu.open();
  await expect(p.menu.panel).toHaveAttribute("aria-hidden", "false");
  await expect(p.menu.items).toHaveCount(5);
  await page.screenshot({ path: info.outputPath("menu-open.png"), animations: "disabled" });
  await p.menu.close();
  await expect(p.menu.panel).toHaveAttribute("aria-hidden", "true");
  await expect(p.cards).toHaveCount(6);
});
test("M2: перелік пунктів меню", async ({ inventoryPage: p }) => {
  await p.menu.open();
  await expect(p.menu.items).toHaveText([
    "All Items",
    "Dynamic Catalog",
    "About",
    "Logout",
    "Reset App State",
  ]);
});
test("M3: вихід і захист каталогу", async ({
  inventoryPage: p,
  loginPage: login,
  page,
}) => {
  await p.menu.open();
  await p.menu.logout();
  await expect(page).toHaveURL(/\/$/);
  await expect(login.submit).toBeVisible();
  await p.open();
  await expect(page).toHaveURL(/\/$/);
  await expect(login.error).toContainText(
    "You can only access '/inventory.html' when you are logged in.",
  );
});
test("M4: All Items повертає з кошика", async ({ inventoryPage: p, page }) => {
  await p.header.openCart();
  await expect(page).toHaveURL(/cart.html$/);
  await p.menu.open();
  await p.menu.allItems();
  await expect(page).toHaveURL(/inventory.html$/);
  await expect(p.cards).toHaveCount(6);
});
