import { chromium } from "playwright-core";
const b = await chromium.launch({ executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe" });
const p = await b.newPage({ viewport: { width: 1440, height: 1000 } });
await p.goto("http://127.0.0.1:3200/", { waitUntil: "networkidle" });
const fig = p.locator("#plan figure").first();
console.log("count:", await p.locator("#plan figure img").count());
const info = await p.locator("#plan img").first().evaluate((el) => {
  const r = el.getBoundingClientRect();
  const cs = getComputedStyle(el);
  return { src: el.currentSrc.slice(0, 80), w: r.width, h: r.height, opacity: cs.opacity, display: cs.display, complete: el.complete, natural: [el.naturalWidth, el.naturalHeight] };
});
console.log(JSON.stringify(info));
await fig.screenshot({ path: "_screenshots/plan-figure.png" });
await b.close();
