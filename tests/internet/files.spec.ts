import { test, expect } from "../fixtures/internet";
import path from "node:path";
import fs from "node:fs";
test("A1 - вивантаження файлу", async ({ page, ui }) => {
  await ui.open("/upload");
  await ui.uploadInput.setInputFiles(
    path.join(__dirname, "files", "upload-sample.txt"),
  );
  await ui.uploadSubmit.click();
  await expect(ui.heading).toHaveText("File Uploaded!");
  await expect(ui.uploadedFiles).toHaveText("upload-sample.txt");
});
test("A2 - завантаження непорожнього файлу", async ({ page, ui }, info) => {
  await ui.open("/download");
  const link = ui.downloadLink;
  await expect(link).toBeVisible();
  const pending = page.waitForEvent("download");
  await link.click();
  const download = await pending;
  await expect.poll(() => download.suggestedFilename()).not.toBe("");
  const target = info.outputPath(path.basename(download.suggestedFilename()));
  await download.saveAs(target);
  await expect
    .poll(() => (fs.existsSync(target) ? fs.statSync(target).size : 0))
    .toBeGreaterThan(0);
  await info.attach("download-info", {
    body: JSON.stringify({
      name: download.suggestedFilename(),
      bytes: fs.statSync(target).size,
    }),
    contentType: "application/json",
  });
});
