import { chromium } from "playwright-core";
import { mkdirSync } from "node:fs";
mkdirSync("_screenshots", { recursive: true });
const browser = await chromium.launch({ executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe" });
const shots = [
  ["/", "home-desktop", 1440, 1000],
  ["/", "home-mobile", 390, 844],
  ["/transparency", "transparency-desktop", 1440, 1000],
  ["/donate", "donate-desktop", 1440, 1000],
];
for (const [path, name, width, height] of shots) {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
  const res = await page.goto("http://127.0.0.1:3200" + path, { waitUntil: "networkidle" });
  await page.waitForTimeout(500);
  await page.screenshot({ path: `_screenshots/${name}.png`, fullPage: true });
  console.log(name, res.status());
  await page.close();
}
const p2 = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
await p2.goto("http://127.0.0.1:3200/", { waitUntil: "networkidle" });
await p2.screenshot({ path: "_screenshots/home-mobile-top.png" });
await browser.close();
