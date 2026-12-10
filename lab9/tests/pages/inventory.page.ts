import { Page } from "@playwright/test";
import { ProductCard } from "../components/product-card.component";
import { Header } from "../components/header.component";
import { Sidebar } from "../components/sidebar.component";
export class InventoryPage {
  readonly header: Header;
  readonly menu: Sidebar;
  constructor(private page: Page) {
    this.header = new Header(page.locator(".primary_header"));
    this.menu = new Sidebar(page.locator("#menu_button_container"));
  }
  get cards() {
    return this.page.locator(".inventory_item");
  }
  get container() {
    return this.page.getByTestId("inventory-container");
  }
  get prices() {
    return this.cards.getByTestId("inventory-item-price");
  }
  get sort() {
    return this.page.getByTestId("product-sort-container");
  }
  async open() {
    await this.page.goto("/inventory.html");
  }
  product(name: string) {
    return new ProductCard(
      this.cards.filter({ has: this.page.getByText(name, { exact: true }) }),
    );
  }
  async sortBy(value: "az" | "za" | "lohi" | "hilo") {
    await this.sort.selectOption(value);
  }
}
