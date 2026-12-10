import { test as base, expect } from "@playwright/test";
import { LoginPage } from "../pages/login.page";
import { InventoryPage } from "../pages/inventory.page";
import { CartPage } from "../pages/cart.page";
import { CheckoutPage } from "../pages/checkout.page";
import { hash, seed } from "../data/factories";
type Fixtures = {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  catalog: InventoryPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
  seedFaker: void;
};
export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  catalog: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },
  inventoryPage: async ({ catalog }, use) => {
    await catalog.open();
    await use(catalog);
  },
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },
  seedFaker: [
    async ({}, use, info) => {
      const value = hash(info.titlePath.join(" > "));
      seed(value);
      info.annotations.push({ type: "faker-seed", description: String(value) });
      await use();
    },
    { auto: true },
  ],
});
export { expect };
