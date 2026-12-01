import { chromium } from "playwright-core";
import { mkdirSync } from "node:fs";
mkdirSync("_screenshots", { recursive: true });
const b = await chromium.launch({ executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe" });

async function shot(path, name, width = 1440, height = 1000, fullPage = true) {
  const page = await b.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
  const res = await page.goto("http://127.0.0.1:3200" + path, { waitUntil: "networkidle" });
  await page.evaluate(async () => { const s = innerHeight * 0.8; for (let y = 0; y < document.body.scrollHeight; y += s) { scrollTo(0, y); await new Promise(r => setTimeout(r, 100)); } scrollTo(0, 0); });
  await page.waitForTimeout(700);
  await page.screenshot({ path: `_screenshots/${name}.png`, fullPage });
  console.log(name, res.status(), page.url());
  await page.close();
}

await shot("/en", "i18n-en-home");
await shot("/fr", "i18n-fr-home");
await shot("/el", "i18n-el-home");
await shot("/fr/donate", "i18n-fr-donate");
await shot("/el/transparency", "i18n-el-transparency");
const root = await b.newPage();
await root.goto("http://127.0.0.1:3200/", { waitUntil: "networkidle" });
console.log("root ->", root.url());
await b.close();
