import { test, expect } from "../fixtures";
test("I1: six products", async ({ inventoryPage: p }) => {
  await expect(p.cards).toHaveCount(6);
});
test("I2: prices sorted low to high", async ({ inventoryPage: p }) => {
  await p.sortBy("lohi");
  await expect(p.sort).toHaveValue("lohi");
  await expect(p.prices).toHaveText([
    "$7.99",
    "$9.99",
    "$15.99",
    "$15.99",
    "$29.99",
    "$49.99",
  ]);
});
test("I3: adding one product updates badge", async ({ inventoryPage: p }) => {
  await expect(p.header.cartBadge).toHaveCount(0);
  await p.product("Sauce Labs Backpack").addToCart();
  await expect(p.header.cartBadge).toHaveText("1");
});
test("I4: removing product clears badge", async ({ inventoryPage: p }) => {
  const item = p.product("Sauce Labs Bike Light");
  await item.addToCart();
  await expect(p.header.cartBadge).toHaveText("1");
  await item.remove();
  await expect(p.header.cartBadge).toHaveCount(0);
  await expect(item.addButton).toBeVisible();
});
