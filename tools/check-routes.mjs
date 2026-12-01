import { chromium } from "playwright-core";
import { mkdirSync } from "node:fs";
mkdirSync("_screenshots", { recursive: true });
const BASE = "http://127.0.0.1:3200";
const b = await chromium.launch({ executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe" });

const pages = ["/en", "/en/mission", "/en/how-it-works", "/en/fleet", "/en/crypto", "/en/donate",
  "/en/transparency", "/en/news", "/en/news/why-we-start-in-chalkidiki", "/en/get-involved",
  "/en/about", "/en/faq", "/en/contact", "/en/legal", "/fr/news", "/el/news"];

let failures = 0;
for (const path of pages) {
  const p = await b.newPage();
  const res = await p.goto(BASE + path, { waitUntil: "domcontentloaded" });
  const h1 = await p.locator("h1").first().innerText().catch(() => "(no h1)");
  if (res.status() !== 200) { failures++; console.log("FAIL", path, res.status()); }
  else console.log("200", path, "|", h1.slice(0, 50));
  await p.close();
}
console.log("route failures:", failures);

// link crawl on a few pages
const crawl = ["/en", "/en/news", "/en/news/budget-study-explained", "/fr"];
const seen = new Set();
const bad = [];
for (const path of crawl) {
  const p = await b.newPage();
  await p.goto(BASE + path, { waitUntil: "networkidle" });
  const links = await p.$$eval("a[href]", (as) => as.map((a) => a.getAttribute("href")));
  for (const l of links) {
    if (!l || l.startsWith("#") || l.startsWith("mailto:") || l.startsWith("http")) continue;
    if (seen.has(l)) continue;
    seen.add(l);
    const r = await p.request.get(BASE + l);
    if (!r.ok()) bad.push(`${l} -> ${r.status()}`);
  }
  await p.close();
}
console.log("checked links:", seen.size, "broken:", bad.length ? bad.join(", ") : "none");
await b.close();
