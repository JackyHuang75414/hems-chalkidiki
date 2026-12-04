import { chromium } from "playwright-core";
import { mkdirSync, writeFileSync } from "node:fs";

const BASE = "http://127.0.0.1:3200";
const locales = ["en", "fr", "el"];
const staticPaths = [
  "", "/mission", "/how-it-works", "/fleet", "/crypto", "/donate", "/transparency",
  "/news", "/get-involved", "/about", "/faq", "/contact", "/legal",
];
const newsSlugs = [
  "why-we-start-in-chalkidiki", "budget-study-explained", "why-no-card-payments",
  "designing-a-public-treasury", "eight-donor-interviews", "first-transparency-report",
];
const failures = [];
const checks = [];
const consoleErrors = [];
const record = (name, ok, detail = "") => {
  checks.push({ name, ok, detail });
  if (!ok) failures.push(`${name}${detail ? `: ${detail}` : ""}`);
};

mkdirSync("_screenshots", { recursive: true });
const browser = await chromium.launch({
  executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
});
const context = await browser.newContext();
await context.grantPermissions(["clipboard-read", "clipboard-write"], { origin: BASE });
const request = context.request;

let checkedRoutes = 0;
for (const locale of locales) {
  for (const path of [...staticPaths, ...newsSlugs.map((slug) => `/news/${slug}`)]) {
    const url = `/${locale}${path}`;
    const response = await request.get(BASE + url);
    const html = await response.text();
    const h1Count = (html.match(/<h1[\s>]/g) || []).length;
    record(`route ${url}`, response.status() === 200 && h1Count === 1, `${response.status()}, h1=${h1Count}`);
    checkedRoutes += 1;
  }
}

for (const locale of locales) {
  const jsonResponse = await request.get(`${BASE}/${locale}/news/feed.json`);
  const feed = await jsonResponse.json();
  record(
    `JSON feed ${locale}`,
    jsonResponse.status() === 200 && feed.version === "https://jsonfeed.org/version/1.1" && feed.items.length === 6,
    `status=${jsonResponse.status()}, items=${feed.items?.length}`,
  );
  const rssResponse = await request.get(`${BASE}/${locale}/news/feed.xml`);
  const rss = await rssResponse.text();
  record(
    `RSS feed ${locale}`,
    rssResponse.status() === 200 && rss.includes("<rss version=\"2.0\"") && (rss.match(/<item>/g) || []).length === 6,
    `status=${rssResponse.status()}`,
  );
}

const page = await context.newPage();
page.on("pageerror", (error) => consoleErrors.push(error.message));
page.on("console", (message) => {
  if (message.type() === "error") consoleErrors.push(message.text());
});

await page.goto(`${BASE}/en/news?category=field`, { waitUntil: "networkidle" });
const frenchHref = await page.locator('a[hreflang="fr"]').first().getAttribute("href");
record("locale switch preserves category query", frenchHref === "/fr/news?category=field", String(frenchHref));
await page.getByLabel("Email address").fill("donor@example.org");
await page.getByRole("button", { name: "Subscribe", exact: true }).click();
record("subscription demo is explicit", await page.getByText("Demo complete — nothing was stored or sent.").isVisible());

await page.goto(`${BASE}/en/faq`, { waitUntil: "domcontentloaded" });
record("FAQ has at least ten questions", (await page.locator("details").count()) >= 10, String(await page.locator("details").count()));

await page.goto(`${BASE}/en/donate`, { waitUntil: "networkidle" });
record("receipt email starts hidden", (await page.locator('input[type="email"]').count()) === 0);
await page.getByLabel("Email me a donation receipt (optional)").check();
const receiptEmail = page.locator('input[type="email"]');
record("receipt email is conditional and required", (await receiptEmail.count()) === 1 && (await receiptEmail.getAttribute("required")) !== null);
await page.getByRole("button", { name: "Monthly", exact: true }).click();
record("monthly pledge explanation is visible", await page.getByText("Monthly giving is a pledge, not an automatic debit: your wallet must approve each transfer.").isVisible());
for (const locale of locales) {
  for (const suffix of ["/donate", "/transparency", "/legal"]) {
    await page.goto(`${BASE}/${locale}${suffix}`, { waitUntil: "domcontentloaded" });
    const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
    const french = await page.locator('link[hreflang="fr"]').getAttribute("href");
    const ogCount = await page.locator('meta[property="og:image"]').count();
    record(
      `metadata ${locale}${suffix}`,
      canonical === `https://hems-chalkidiki.org/${locale}${suffix}` && Boolean(french) && ogCount > 0,
      `canonical=${canonical}, fr=${french}, og=${ogCount}`,
    );
  }
}

await page.goto(`${BASE}/en/news/why-we-start-in-chalkidiki`, { waitUntil: "networkidle" });
record("article has author, heading and caption", (await page.locator("article h2").count()) >= 1 && (await page.locator("figcaption").count()) === 1 && (await page.getByText("HEMS Chalkidiki project team", { exact: true }).count()) === 1);
await page.getByRole("button", { name: "Copy article link" }).click();
let copyFeedback = true;
try {
  await page.getByText("Link copied", { exact: true }).waitFor({ state: "visible", timeout: 3000 });
} catch {
  copyFeedback = false;
}
record("copy-link feedback", copyFeedback, await page.locator("article button").first().innerText());

for (const path of ["/en", "/en/news/why-we-start-in-chalkidiki"]) {
  await page.goto(BASE + path, { waitUntil: "domcontentloaded" });
  const og = await page.locator('meta[property="og:image"]').first().getAttribute("content");
  const twitter = await page.locator('meta[name="twitter:image"]').first().getAttribute("content");
  let imageStatus = 0;
  if (og) imageStatus = (await request.get(new URL(og).origin === new URL(BASE).origin ? og : BASE + new URL(og).pathname + new URL(og).search)).status();
  record(`social metadata ${path}`, Boolean(og && twitter && og.startsWith("https://hems-chalkidiki.org/")) && imageStatus === 200, `og=${og}, image=${imageStatus}`);
}
for (const path of ["/favicon.ico", "/icon.png", "/apple-icon.png"]) {
  const response = await request.get(BASE + path);
  record(`icon ${path}`, response.status() === 200 && (await response.body()).length > 100);
}

await page.setViewportSize({ width: 390, height: 844 });
await page.goto(`${BASE}/en`, { waitUntil: "networkidle" });
await page.getByRole("button", { name: "Open menu" }).click();
record("mobile dialog opens with close focused", await page.getByRole("dialog").isVisible() && (await page.evaluate(() => document.activeElement?.getAttribute("aria-label"))) === "Close menu");
await page.keyboard.press("Escape");
record("Escape closes dialog and restores trigger", (await page.getByRole("dialog").count()) === 0 && (await page.evaluate(() => document.activeElement?.getAttribute("aria-label"))) === "Open menu");

const mobilePaths = ["/en", "/fr/news", "/el/news/why-we-start-in-chalkidiki", "/el/donate", "/fr/legal", "/en/transparency", "/en/faq"];
for (const path of mobilePaths) {
  await page.goto(BASE + path, { waitUntil: "domcontentloaded" });
  const dimensions = await page.evaluate(() => ({ width: innerWidth, scrollWidth: document.documentElement.scrollWidth }));
  record(`390px no overflow ${path}`, dimensions.scrollWidth <= dimensions.width, JSON.stringify(dimensions));
}

async function capture(path, name, width = 1440, height = 1000) {
  const shot = await context.newPage();
  await shot.setViewportSize({ width, height });
  await shot.goto(BASE + path, { waitUntil: "domcontentloaded", timeout: 60_000 });
  await shot.evaluate(async () => {
    const step = innerHeight * 0.8;
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      scrollTo(0, y);
      await new Promise((resolve) => setTimeout(resolve, 80));
    }
    scrollTo(0, 0);
  });
  await shot.waitForTimeout(500);
  await shot.screenshot({ path: `_screenshots/${name}.png`, fullPage: true });
  await shot.close();
}
await capture("/en/news", "v4-news-desktop");
await capture("/en/news/why-we-start-in-chalkidiki", "v4-article-desktop");
await capture("/en/donate", "v4-donate-desktop");
await capture("/fr/news", "v4-news-mobile-fr", 390, 844);
await capture("/el/news/why-we-start-in-chalkidiki", "v4-article-mobile-el", 390, 844);
await capture("/en/donate", "v4-donate-mobile", 390, 844);

record("no browser console errors", consoleErrors.length === 0, consoleErrors.join(" | "));
await browser.close();

const summary = { checkedRoutes, checkCount: checks.length, failures, consoleErrors, checks };
writeFileSync("_screenshots/verification-v4.json", JSON.stringify(summary, null, 2));
console.log(JSON.stringify({ checkedRoutes, checkCount: checks.length, failures, consoleErrors }, null, 2));
if (failures.length) process.exitCode = 1;
