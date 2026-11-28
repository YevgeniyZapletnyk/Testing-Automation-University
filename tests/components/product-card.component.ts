import { Locator } from "@playwright/test";
export class ProductCard {
  constructor(readonly root: Locator) {}
  get name() {
    return this.root.getByTestId("inventory-item-name");
  }
  get price() {
    return this.root.getByTestId("inventory-item-price");
  }
  get quantity() {
    return this.root.getByTestId("item-quantity");
  }
  get addButton() {
    return this.root.getByRole("button", { name: "Add to cart", exact: true });
  }
  get removeButton() {
    return this.root.getByRole("button", { name: "Remove", exact: true });
  }
  async addToCart() {
    await this.addButton.click();
  }
  async remove() {
    await this.removeButton.click();
  }
}
