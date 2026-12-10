import { test, expect } from "../fixtures";
import { makeCustomer, seed } from "../data/factories";
test("замовлення завершується подякою", { tag: '@smoke' }, async ({
  inventoryPage: p,
  cartPage: cart,
  checkoutPage: c,
}, info) => {
  await test.step('Додати товар до кошика', async () => {
    await p.product("Sauce Labs Bike Light").addToCart();
  });
  await test.step('Перейти до оформлення', async () => {
    await p.header.openCart();
    await cart.checkout();
  });
  const customer = makeCustomer();
  await info.attach("customer", {
    body: JSON.stringify(customer),
    contentType: "application/json",
  });
  await test.step('Заповнити дані й підтвердити замовлення', async () => {
    await c.fillCustomer(customer);
    await c.finish();
    await expect(c.completeHeader).toHaveText("Thank you for your order!");
  });
});
test("порожнє прізвище блокує оформлення", async ({
  inventoryPage: p,
  cartPage: cart,
  checkoutPage: c,
}) => {
  await p.product("Sauce Labs Onesie").addToCart();
  await p.header.openCart();
  await cart.checkout();
  await c.fillCustomer(makeCustomer({ lastName: "" }));
  await expect(c.error).toContainText("Last Name is required");
});
test("Faker відтворює дані та overrides", async ({}, info) => {
  seed(2026);
  const first = makeCustomer();
  seed(2026);
  expect(makeCustomer()).toEqual(first);
  expect(makeCustomer({ lastName: "" }).lastName).toBe("");
  await info.attach("seed-2026", {
    body: JSON.stringify(first),
    contentType: "application/json",
  });
});
