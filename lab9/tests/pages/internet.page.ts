import { Page } from "@playwright/test";
export class InternetPage {
  constructor(private page: Page) {}
  async open(path: string) {
    await this.page.goto(path);
  }
  get lastNameHeader() {
    return this.page
      .locator("#table1")
      .getByRole("columnheader", { name: "Last Name" });
  }
  get conway() {
    return this.page.locator("#table1 tbody tr").filter({ hasText: "Conway" });
  }
  get names() {
    return this.page.locator("#table1 tbody tr td:first-child");
  }
  get dues() {
    return this.page.locator("#table1 tbody tr td:nth-child(4)");
  }
  get rows() {
    return this.page.locator("#table1 tbody tr");
  }
  get editor() {
    return this.page.frameLocator("#mce_0_ifr").locator("#tinymce");
  }
  get newWindowLink() {
    return this.page.getByRole("link", { name: "Click Here", exact: true });
  }
  get start() {
    return this.page.getByRole("button", { name: "Start", exact: true });
  }
  get downloadLink() {
    return this.page.locator('a[href^="download/"]').first();
  }
  get dropdown() {
    return this.page.getByRole("combobox");
  }
  get boxes() {
    return this.page.getByRole("checkbox");
  }
  get slider() {
    return this.page.getByRole("slider");
  }
  get heading() {
    return this.page.locator("h3");
  }
  get finish() {
    return this.page.locator("#finish");
  }
  get loading() {
    return this.page.locator("#loading");
  }
  get result() {
    return this.page.locator("#result");
  }
  get uploadInput() {
    return this.page.locator("#file-upload");
  }
  get uploadSubmit() {
    return this.page.locator("#file-submit");
  }
  get uploadedFiles() {
    return this.page.locator("#uploaded-files");
  }
  get range() {
    return this.page.locator("#range");
  }
  get selectedOption() {
    return this.dropdown.locator("option:checked");
  }
  get options() {
    return this.dropdown.locator("option");
  }
  get firstBox() {
    return this.boxes.nth(0);
  }
  get secondBox() {
    return this.boxes.nth(1);
  }
  get conwayEmail() {
    return this.conway.locator("td").nth(2);
  }
  get conwayDue() {
    return this.conway.locator("td").nth(3);
  }
  async triggerDialog(button: string) {
    await this.page
      .getByRole("button", { name: "Click for JS " + button, exact: true })
      .click();
  }
  async openWindow() {
    const pending = this.page.context().waitForEvent("page");
    await this.newWindowLink.click();
    return new InternetPage(await pending);
  }
  async close() {
    await this.page.close();
  }
  url() {
    return this.page.url();
  }
}
