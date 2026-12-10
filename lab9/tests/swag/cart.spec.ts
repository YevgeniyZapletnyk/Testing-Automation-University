import { test, expect } from "../fixtures";
import { PRODUCTS } from "../data/products";
test("V1: badge counts three distinct products", async ({
  inventoryPage: p,
}) => {
  await expect(p.header.cartBadge).toHaveCount(0);
  for (const [i, item] of PRODUCTS.entries()) {
    const card = p.product(item.name);
    await card.addToCart();
    await expect(p.header.cartBadge).toHaveText(String(i + 1));
    await expect(card.removeButton).toBeVisible();
  }
});
test("V2: cart contains exactly three products", { tag: '@smoke' }, async ({
  inventoryPage: p,
  cartPage: cart,
  page,
}) => {
  for (const item of PRODUCTS) await p.product(item.name).addToCart();
  await p.header.openCart();
  await expect(page).toHaveURL(/cart.html$/);
  await expect(p.header.cartBadge).toHaveText("3");
  await expect(cart.items).toHaveCount(3);
  for (const item of PRODUCTS) {
    const row = cart.product(item.name);
    await expect(row.root).toHaveCount(1);
    await expect(row.name).toHaveText(item.name);
    await expect(row.price).toHaveText(item.price);
    await expect(row.quantity).toHaveText("1");
  }
});
