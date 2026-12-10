import { Locator } from "@playwright/test";
export class Sidebar {
  constructor(private root: Locator) {}
  get panel() {
    return this.root.locator(".bm-menu-wrap");
  }
  get items() {
    return this.root.locator(".bm-item-list a");
  }
  private get opener() {
    return this.root.getByRole("button", { name: "Open Menu" });
  }
  private get closer() {
    return this.root.getByRole("button", { name: "Close Menu" });
  }
  async open() {
    await this.opener.click();
  }
  async close() {
    await this.closer.click();
  }
  async logout() {
    await this.root.getByTestId("logout-sidebar-link").click();
  }
  async allItems() {
    await this.root.getByTestId("inventory-sidebar-link").click();
  }
}
