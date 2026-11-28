import { Locator } from "@playwright/test";
export class Header {
  constructor(private root: Locator) {}
  get cartBadge() {
    return this.root.getByTestId("shopping-cart-badge");
  }
  async openCart() {
    await this.root.getByTestId("shopping-cart-link").click();
  }
}
