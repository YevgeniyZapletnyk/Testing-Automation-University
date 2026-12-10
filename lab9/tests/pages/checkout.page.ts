import { Page } from "@playwright/test";
import { Customer } from "../data/factories";
export class CheckoutPage {
  constructor(private page: Page) {}
  get error() {
    return this.page.getByTestId("error");
  }
  get completeHeader() {
    return this.page.getByTestId("complete-header");
  }
  async fillCustomer(c: Customer) {
    await this.page.getByTestId("firstName").fill(c.firstName);
    await this.page.getByTestId("lastName").fill(c.lastName);
    await this.page.getByTestId("postalCode").fill(c.postalCode);
    await this.page.getByTestId("continue").click();
  }
  async finish() {
    await this.page.getByTestId("finish").click();
  }
}
