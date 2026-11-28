import { test as base, expect } from "@playwright/test";
import { InternetPage } from "../pages/internet.page";
export const test = base.extend<{ ui: InternetPage }>({
  ui: async ({ page }, use) => {
    await use(new InternetPage(page));
  },
});
export { expect };
