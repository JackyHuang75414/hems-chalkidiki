import { chromium } from "playwright-core";
const b = await chromium.launch({ executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe" });
const p = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
await p.goto("http://127.0.0.1:3200/donate", { waitUntil: "networkidle" });
await p.screenshot({ path: "_screenshots/donate-mobile-top.png" });
await p.goto("http://127.0.0.1:3200/", { waitUntil: "networkidle" });
await p.screenshot({ path: "_screenshots/home-mobile-top.png" });
await b.close();
console.log("done");
