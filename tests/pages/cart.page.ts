import { Page } from "@playwright/test";
import { ProductCard } from "../components/product-card.component";
export class CartPage {
  constructor(private page: Page) {}
  get items() {
    return this.page.getByTestId("inventory-item");
  }
  product(name: string) {
    return new ProductCard(
      this.items.filter({ has: this.page.getByText(name, { exact: true }) }),
    );
  }
  async checkout() {
    await this.page.getByTestId("checkout").click();
  }
}
