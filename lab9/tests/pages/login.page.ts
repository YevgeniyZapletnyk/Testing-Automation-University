import { Page } from "@playwright/test";
export class LoginPage {
  constructor(private page: Page) {}
  private get username() {
    return this.page.getByTestId("username");
  }
  private get password() {
    return this.page.getByTestId("password");
  }
  get submit() {
    return this.page.getByRole("button", { name: "Login", exact: true });
  }
  get error() {
    return this.page.getByTestId("error");
  }
  async open() {
    await this.page.goto("/");
  }
  async loginAs(username: string, password = "secret_sauce") {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.submit.click();
  }
}
