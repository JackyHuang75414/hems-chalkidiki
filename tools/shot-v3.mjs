import { chromium } from "playwright-core";
const BASE = "http://127.0.0.1:3200";
const b = await chromium.launch({ executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe" });

async function shot(path, name, width = 1440, height = 1000, full = true) {
  const p = await b.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
  await p.goto(BASE + path, { waitUntil: "networkidle" });
  await p.evaluate(async () => { const s = innerHeight * 0.8; for (let y = 0; y < document.body.scrollHeight; y += s) { scrollTo(0, y); await new Promise(r => setTimeout(r, 90)); } scrollTo(0, 0); });
  await p.waitForTimeout(600);
  await p.screenshot({ path: `_screenshots/${name}.png`, fullPage: full });
  console.log(name);
  await p.close();
}

await shot("/en/news", "v3-news-index");
await shot("/en/news/why-we-start-in-chalkidiki", "v3-news-article");
await shot("/en/mission", "v3-mission");
await shot("/fr/faq", "v3-faq-fr");
await shot("/en/contact", "v3-contact");
await shot("/en/news", "v3-news-mobile", 390, 844);

// mobile drawer open
const m = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
await m.goto(BASE + "/en", { waitUntil: "networkidle" });
await m.getByRole("button", { name: /open menu/i }).click();
await m.waitForTimeout(400);
await m.screenshot({ path: "_screenshots/v3-mobile-drawer.png" });
console.log("v3-mobile-drawer");
await b.close();
