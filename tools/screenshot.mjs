import { chromium } from "playwright-core";
import { mkdirSync } from "node:fs";

mkdirSync("_screenshots", { recursive: true });

const BASE = "http://127.0.0.1:3200";
const browser = await chromium.launch({
  executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
});

async function capture(path, name, width, height, fullPage = true) {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
  await page.goto(BASE + path, { waitUntil: "networkidle" });

  // Scroll through the document so lazy images load before capturing.
  await page.evaluate(async () => {
    const step = window.innerHeight * 0.8;
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 120));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(900);

  await page.screenshot({ path: `_screenshots/${name}.png`, fullPage });
  console.log(name, "ok");
  await page.close();
}

await capture("/", "home-desktop", 1440, 1000);
await capture("/", "home-mobile", 390, 844);
await capture("/transparency", "transparency-desktop", 1440, 1000);
await capture("/donate", "donate-desktop", 1440, 1000);
await capture("/legal", "legal-desktop", 1440, 1000);

const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
await mobile.goto(BASE + "/", { waitUntil: "networkidle" });
await mobile.waitForTimeout(500);
await mobile.screenshot({ path: "_screenshots/home-mobile-top.png" });
await mobile.close();

await browser.close();
