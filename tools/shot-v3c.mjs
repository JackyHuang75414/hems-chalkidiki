import { chromium } from "playwright-core";
const BASE = "http://127.0.0.1:3200";
const b = await chromium.launch({ executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe" });
async function shot(path, name, width = 1440, height = 1000, full = true) {
  const p = await b.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
  await p.goto(BASE + path, { waitUntil: "networkidle" });
  await p.evaluate(async () => { const s = innerHeight * 0.8; for (let y = 0; y < document.body.scrollHeight; y += s) { scrollTo(0, y); await new Promise(r => setTimeout(r, 90)); } scrollTo(0, 0); });
  await p.waitForTimeout(700);
  await p.screenshot({ path: `_screenshots/${name}.png`, fullPage: full });
  console.log(name);
  await p.close();
}
await shot("/en", "v3-home");
await shot("/en/news", "v3-news-index");
await shot("/el/mission", "v3-mission-el");
await shot("/en/faq", "v3-faq");
await shot("/en", "v3-home-mobile", 390, 844);
await b.close();
