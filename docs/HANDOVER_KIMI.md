# 交接文件：HEMS Chalkidiki 網站前端（給 Kimi 的完整工作規格）

> 讀完這份再動手。這不是「改一個頁面」的任務，而是把一個 **14 頁、三語、內容驅動** 的非營利募款網站做完整。
> 最後更新：2026-12-04（Base Sepolia slice）。工作目錄：`D:\软件工程\Engineering Project - HEMS`。

---

## 0. 你現在要接手的東西（30 秒版）

| 項目 | 內容 |
|---|---|
| 專案 | EFREI Paris M2 Engineering Project 2026/27，**第 1 組** |
| 網站對象 | 希臘 Chalkidiki（哈爾基迪基）的**非營利直升機緊急醫療服務 HEMS** |
| 網站目的 | 讓訪客理解需求 → 相信組織 → **用加密貨幣捐款**，並能自己查帳 |
| 技術棧 | Next.js **15.5.29**（App Router）+ React 19 + TypeScript 5.9 + Tailwind CSS **v4**；wagmi/viem/TanStack Query；Solidity 0.8.39（npm solc） |
| 語言 | **English（預設）/ Français / Ελληνικά**，三語都要完整，不可只做英文 |
| 目前狀態 | 14 個 route／三語內容完整；Base Sepolia 合約、wallet、receipt 與直接事件帳本已實作並通過 mock 驗證；尚未實際部署或發送真實測試網捐款 |
| 你的任務 | 先依 `docs/BASE_SEPOLIA.md` 在本機完成真實 testnet 部署與 ETH/USDC 驗收，再補真實訪談、法規法源及母語校對 |

⚠️ **HEMS = Helicopter Emergency Medical Service（直升機緊急醫療服務），不是 Home Energy Management System。**

### 0.1 交付狀態（2026-11-27 v4，接手前請先確認）

已完成並驗證：

- **14 個 route × 3 語言**：57 個三語內容頁，另有 6 個本地化 RSS／JSON feed；`pnpm typecheck`、`pnpm build` 無警告通過。
- News：**6 篇文章 × 3 語**；列表有分類篩選、RSS／JSON feed、明確標示 demo 的訂閱 UI；文章有作者、圖說、內文小標、前後篇、相關文章與複製連結。
- 首頁有 `Latest updates`（最新 3 篇）；語言切換會保留目前路徑與 query。
- 手機抽屜有 portal、鎖滾動、焦點循環、Escape 關閉與觸發鈕焦點還原；全站補 `:focus-visible` 與 reduced-motion。
- 捐款收據 email 改為**選填且勾選後才顯示**；月捐明示為手動 pledge，不是自動扣款；FAQ 補到 10 題。
- 每頁有 canonical、hreflang、OG／Twitter 圖；文章使用各自的動態 OG 圖。favicon ICO、512 PNG、180 Apple icon 與原 SVG 均已生成。
- `tools/verify-v4.mjs` 驗證 **95 項、0 失敗、0 console error**，含 57 個內容頁、6 個 feed、390px 無橫向溢出與鍵盤操作。截圖為 `_screenshots/v4-*.png`，完整結果在 `_screenshots/verification-v4.json`。

**還沒做（下一位的主要工作，依優先順序）**：

1. 捐款後端：wallet connect（wagmi/viem）、合約部署 Base Sepolia、indexer 把鏈上事件寫進帳本頁；新增套件前先問使用者。
2. `transparency` 的數字仍是 `lib/content.ts` 的示範資料，需改成由 indexer 取得；不可把 demo 數字當真實募款成果。
3. 真實內容：訪談、逐條法規法源、實地新聞照片與具名作者（目前作者是專案團隊）。
4. Lighthouse mobile 分數尚未量測；本輪只完成手動無障礙改善與 Playwright 檢查，不可宣稱已達 85／95／90／90。
5. FR/EL 仍需母語者校對，尤其法律頁。
6. 訂閱表單目前僅 UI demo，不會儲存或寄送 email；需要實際訂閱時再接後端與同意紀錄。

### 0.2 Base Sepolia 實作交接（2026-12-04）

本小節取代 0.1「還沒做」第 1／2 點的舊狀態：

- **合約與工具已完成**：`contracts/HEMSDonation.sol` 將 ETH 全額、USDC 精確金額直接轉入 immutable treasury；沒有 owner/withdraw/pause/upgrade。`tools/contracts/` 可重現編譯、部署、read-only bytecode/immutables 檢查與 smoke tests。
- **捐款 UI 已完成**：wagmi injected connector、Base Sepolia 強制切鏈、錯誤網路阻擋、ETH donation、USDC 精確 approve＋獨立 donation、pending/rejected/reverted/error、success receipt、完整 hash 與 BaseScan/ledger 連結。未設定合約時不觸發錢包，仍是明示 setup demo。
- **透明帳本已完成**：`lib/blockchain/ledger.ts` 從 `HEMS_DEPLOYMENT_BLOCK` 分段讀取 `DonationReceived`，計算 live totals/donors 並列出最新 50 筆；live 與六筆 sample 明確分區。RPC 或設定失敗只顯示錯誤，不會用 sample 冒充。
- **驗證已跑**：合約 compile/smoke tests；production 57 routes／95 項、0 失敗；本機 mock wallet/RPC 12 項、0 失敗、0 console error，含完整 hash 與整數 100 USDC 格式化。
- **不可誤稱已完成**：mock hash 僅供 UI 驗證，不是 Base Sepolia 交易。目前沒有部署地址、deployment block 或真實捐款 hash。下一位必須依 `docs/BASE_SEPOLIA.md`，在本機 `.env.local` 使用 testnet-only deployer/gas/treasury 實際部署並完成 ETH＋USDC BaseScan 驗收；私鑰與助記詞不可貼到聊天或 Git。
- 本切片刻意不含 DB/indexer、NFT receipt、自動月扣、email backend、admin dashboard、mainnet 部署。歐元換算僅指示性，月捐不會自動扣款。

---

## 1. 三個不可動搖的前提（違反就整份重做）

### 1.1 只收加密貨幣，沒有信用卡
因為專案尚未成為希臘的法人實體，無法開立 merchant account，所以**不能有卡片、PayPal、SEPA 的介面或暗示**。
任何「用卡片捐款」的 UI、按鈕、文案都算錯誤。要做的反而是把限制說清楚：新增/維持 `Why crypto` 這類教育頁面。

### 1.2 「可驗證的透明」是核心賣點，不是附加頁
希臘當地有嚴重的貪腐觀感，居民的第一個問題不是「捐多少」而是「我怎麼查」。
所以：公開金庫地址、逐筆交易、預算 vs 實際、獨立醫療委員會、年度報告——這些必須是**一等公民頁面**，不是 footer 裡的一行連結。

### 1.3 希臘藍白，不要紅色
- `navy #06263f`、`blue #0b5ca8`、`white`、`tint #eef4fa`、`muted #4f6479`
- 禁用：紅色 accent、粉色、任何暖色系 CTA。唯一例外是照片本身的顏色。
- 標題襯線 Newsreader、內文 Inter、數字與標籤 JetBrains Mono。

---

## 2. 現在的程式碼長什麼樣（不要重寫，延續）

```
app/
  globals.css                 # Tailwind v4 @theme 設計 token，改顏色只改這裡
  favicon.ico / icon.png / apple-icon.png / icon.svg
  [locale]/
    layout.tsx                # html lang、字體、Header/Footer、metadataBase
    opengraph-image.tsx       # 一般頁共用的三語 OG 圖；twitter-image.tsx re-export
    page.tsx                  # 首頁；其餘 12 個固定 route 各自有 page.tsx
    news/page.tsx             # 列表、分類、feed 連結、訂閱 demo
    news/[slug]/page.tsx      # 文章頁
    news/[slug]/opengraph-image.tsx # 每篇文章的動態 OG 圖
    news/feed.xml/route.ts    # 三語 RSS 2.0
    news/feed.json/route.ts   # 三語 JSON Feed 1.1
components/
  site-header.tsx / mobile-menu.tsx # 導覽、手機 dialog、焦點與 Escape 處理
  site-footer.tsx / brand.tsx / budget-bars.tsx
  donate-form.tsx             # 三步驟捐款 demo、選填收據、手動月捐 pledge
  locale-switcher.tsx         # 保留 pathname + query 的三語切換
  news-card.tsx / news-subscribe-form.tsx / copy-link-button.tsx
  page-blocks.tsx / contact-form.tsx
lib/
  content.ts                  # 數字與資料的單一來源（預算、demo 金庫與帳本、級距）
  news.ts                     # 6 篇三語新聞、作者內容、圖說與文章小標
  i18n/
    config.ts / index.ts / metadata.ts
    en.ts                     # ★ 主字典型別來源（Dictionary = typeof en）
    fr.ts, el.ts              # 結構必須與 en.ts 完全一致
    pages/en.ts               # ★ 各頁字典型別來源；fr.ts / el.ts 對齊
middleware.ts                 # 沒有 locale 前綴 → 302 到 /en
public/photos/                # 9 張 CC 授權照片 + credits.json
tools/verify-v4.mjs           # 95 項正式版瀏覽器驗證與 v4 截圖
tools/build_icons.py          # 重新產生 favicon／PNG／Apple icon
docs/                         # 簡報與研究資料不要動；本交接文件可更新進度
```

**關鍵規則**
- 所有新頁面都放在 `app/[locale]/<slug>/page.tsx`，並在 `generateMetadata` 用字典取標題。
- 所有可見文字都要進 `lib/i18n/*.ts`，**不准 hardcode**。`en.ts` 是 source of truth，新增 key 先改 en，再補 fr / el，最後 `pnpm typecheck` 會抓漏。
- 連結一律用 `localePath(locale, "/news")`，不要手寫 `href="/news"`。
- 數字（€22.4M、€1.98M、1,095 missions…）只能來自 `lib/content.ts`，不要在新頁面重新打一次。
- Server Component 優先；只有互動（表單、篩選、選單）才加 `"use client"`。

---

## 3. 內容的真實數字（寫文案時直接用，不要發明）

| 事實 | 數字 |
|---|---|
| 服務區域 | Chalkidiki 2,918 km²，人口 105,908（2011） |
| 醫院 | 全區只有一間公立醫院，在 Polygyros |
| 重傷後送 | Thessaloniki，>130 km |
| 反應時間 | 陸路 30–45 分鐘；旺季常 >90 分鐘 |
| 10 分鐘內可到醫院 | 只有 10% 居民 |
| 年度訪客 | 5–10 月約 1,000,000 人 |
| 機隊方案 | Airbus H145 ×2（含醫療改裝），基地 Nea Moudania |
| CAPEX | €22,416,277（2 新機方案） |
| 年度 OPEX | €1,975,229 |
| 任務量 | 1,095 次/年、273.75 飛行小時（每趟約 15.2 分鐘） |
| 每小時飛行成本 | €835 |
| 每次任務藥品 | 約 €100 |
| 5 年總需求 | €45.8M |

資料來源：`docs/source-text/`（2024/25 預算研究、2025/26 NFT 募款研究）。**不要改這些數字**；若需要新數字，先問。

---

## 4. 網站必須做到這樣（完整資訊架構）

目前只有 4 頁的內容，目標是 **14 個 route**（不含 404）。`[L]` = 需要三語。

### 4.1 主導覽（Header）
`Mission` · `How it works` · `Transparency` · `News` · `Get involved` ＋ 右側 `Donate` 與語言切換。
手機版用漢堡選單（目前是折行連結，請改成抽屜）。

### 4.2 頁面清單與驗收標準

| # | Route | 頁面 | 必須包含 |
|---|---|---|---|
| 1 | `/[locale]` | Home | Hero（現有）、三個數字、服務三步驟、預算摘要、信任帶、**最新消息 3 則**、捐款 CTA |
| 2 | `/[locale]/mission` | The mission | 地理與醫療落差、地圖（可 SVG）、誰受益、與公立 EMS 的關係、常見質疑 |
| 3 | `/[locale]/how-it-works` | How it works | 派遣流程（Call→Triage→Launch→Handover）、臨床治理、安全與維修、24/7 班表 |
| 4 | `/[locale]/fleet` | Aircraft & base | H145 規格、醫療內裝、基地選址理由、與 DRF/Rega 的比較 |
| 5 | `/[locale]/crypto` | Why crypto / How to donate in crypto | 法律限制說明、錢包教學（3 步）、USDC vs ETH、費用、稅務提醒、詐騙防範 |
| 6 | `/[locale]/donate` | Donate | 現有三步驟流程（沿用）、金額級距、月捐、金庫地址、**完成後可選擇收到 email 收據** |
| 7 | `/[locale]/transparency` | Public ledger | 金庫、多簽、逐筆帳本、預算 vs 實際、文件下載、稽核 |
| 8 | `/[locale]/news` | **News & updates（新增）** | 見第 5 節 |
| 9 | `/[locale]/news/[slug]` | **文章頁（新增）** | 見第 5 節 |
| 10 | `/[locale]/get-involved` | Get involved | 志工、企業合作、基金會、自己發起募款、媒體聯絡 |
| 11 | `/[locale]/about` | About & governance | 組織願景、團隊、醫療顧問委員會、法人進度、合作夥伴 |
| 12 | `/[locale]/faq` | FAQ | 至少 10 題，分三類：服務、捐款、透明 |
| 13 | `/[locale]/contact` | Contact | 表單（姓名/email/主題/訊息）、機構聯絡、媒體信箱 |
| 14 | `/[locale]/legal` | Legal | 現有 5 段 + credits（保留） |

**另外需要**：`not-found`、`sitemap.xml`、`robots.txt`、每個頁面的 OG metadata、`hreflang`（現有 alternates 已設定，請延伸到新頁）。

### 4.3 每頁的共同要求
- 一頁一主標（`<h1>` 只有一個），section 用 `<h2>`。
- 每頁都要有「往下看的理由」：至少一個 CTA 指向 `/donate` 或 `/transparency`。
- 圖片用 `next/image`，`alt` 要有意義；照片只能用 `public/photos/` 既有的 9 張或新增 CC 授權圖片，且必須更新 `credits.json` 與 `/legal#credits`。
- 手機 390px 寬不可橫向滾動；表格在手機要可滾動或改成卡片。

---

## 5. 新增：News & updates（「我們最近的行動」）

這是這次最重要的新頁面。它不是部落格，而是**信任工具**：讓居民與捐款人看到組織「有在動」。

### 5.1 路由
- `/[locale]/news` — 列表頁
- `/[locale]/news/[slug]` — 文章頁（`generateStaticParams` 產生三語 × 每篇）

### 5.2 列表頁要求
- 頁首：`News & updates` + 一句說明（例：*What we did, what we learned, what comes next.*）
- 分類篩選（純前端或 query param 皆可）：`All` / `Field` / `Governance` / `Technology` / `Funding`
- 卡片：日期、分類、標題、2 行摘要、封面圖、閱讀時間
- 第一篇（最新）用大卡片（feature），其餘 2 欄格狀
- 底部：RSS 或 JSON feed 連結（可選）、訂閱 email 區塊（可先做 UI）
- 空狀態與「載入更多」不需要真的後端，先用靜態陣列

### 5.3 文章頁要求
- 標題、日期、分類、作者、閱讀時間
- 封面圖 + 圖片說明
- 內文（3–6 段，含小標 `h2`）
- 文末：`Previous / Next` 導覽、相關文章 2 篇、捐款 CTA
- 分享連結（複製 URL 即可，不要加第三方追蹤 script）
- `generateMetadata`：title、description、OG image

### 5.4 內容模型（建議放 `lib/news.ts`）
```ts
export type NewsPost = {
  slug: string;
  date: string;            // ISO
  category: "field" | "governance" | "technology" | "funding";
  readingMinutes: number;
  image: string;           // /photos/...
  title: Record<Locale, string>;
  excerpt: Record<Locale, string>;
  body: Record<Locale, string[]>;   // 每段一個字串
};
```
三語都要有內容，不可只寫英文再用 fallback（這會被老師抓）。

### 5.5 至少 6 篇種子文章（可依此寫）
1. **"Why we are starting in Chalkidiki"** — 地理與醫療落差，附一張海岸照。`field`
2. **"The 2024/25 budget study, explained"** — €22.4M CAPEX、€1.98M OPEX 怎麼來的。`funding`
3. **"Why we cannot take card payments (yet)"** — 法人、merchant account、合規。`governance`
4. **"Designing a public treasury"** — 2-of-3 multisig、誰簽、怎麼公開。`technology`
5. **"Eight donor interviews: what we are asking"** — 方法論，尚未有結論也要寫。`field`
6. **"Our first transparency report will look like this"** — 預告帳目格式。`governance`

這些都是「學生專案」可以誠實寫的內容：不要捏造已經飛過、已經募到錢、已經簽約。

### 5.6 首頁整合
首頁新增 `Latest updates` 區塊，抓最新 3 篇，樣式沿用現有編輯式排版（日期用 mono、標題用襯線）。

---

## 6. 設計規範（照做，不要自創風格）

- **格線**：內容最大寬度 `78rem`，桌機 12 欄、手機單欄；section 垂直間距 `py-20 lg:py-28`。
- **標題**：`font-serif`（Newsreader），`font-light`，`tracking-[-0.02em]`；首頁 H1 用 `text-display`。
- **小標**：`.eyebrow`（mono、11px、`letter-spacing .18em`、大寫）。
- **數字**：`.num`（JetBrains Mono、tabular-nums）。
- **卡片**：1px `border-line`、`rounded-[4px]`、**沒有陰影**（除了照片上的漸層）。
- **照片**：`.photo` utility（saturate .92 / contrast 1.02），深色區塊用 navy 漸層疊加，文字必須可讀。
- **動效**：只做 hover 的顏色與 1px 位移；不要 parallax、不要 scroll-jacking。
- **法文與希臘文字級**：`html[lang="fr"]` / `html[lang="el"]` 已調降 `--text-display`，新頁面的長標題也要注意不要爆版。

---

## 7. 無障礙與效能（會被評分）

- WCAG 2.1 AA：文字與背景對比 ≥ 4.5:1；焦點可見（`focus-visible` ring）。
- 所有圖片有 `alt`，裝飾圖 `alt=""` + `aria-hidden`。
- 表單有 `<label>`；錯誤訊息用 `aria-live`。
- 鍵盤可完成捐款流程與語言切換。
- 不加任何追蹤 script（Google Analytics 也不行），這是隱私承諾的一部分。
- Lighthouse（mobile）目標：Performance ≥ 85、Accessibility ≥ 95、Best Practices ≥ 90、SEO ≥ 90。
- 首屏圖片 `priority`，其餘 `loading="lazy"`。

---

## 8. 三語規則（最容易出錯的地方）

1. 新增字串 → 先加 `en.ts`，`pnpm typecheck` 會因 `fr.ts` / `el.ts` 缺 key 而報錯，補齊即可。
2. 希臘文用 **Modern Greek**，地名用希臘拼法（Πολύγυρος、Σιθωνία、Θεσσαλονίκη），公司名保留原文（Airbus H145、DRF）。
3. 法文用「vous」、希臘文用複數敬語（εσείς 形式），不要用機器翻譯腔。
4. 日期格式：EN `26 Nov 2026`、FR `26 nov. 2026`、EL `26 Νοε 2026`（可用 `Intl.DateTimeFormat(locale)`）。
5. 語言切換必須保留當前路徑與 query（現有 `locale-switcher.tsx` 已做到路徑，請確認 query 也保留）。
6. `<html lang>` 由 layout 設定；每個頁面要有 `alternates.languages`。

---

## 9. 技術限制與工作方式

- 不要升級 Next / Tailwind 主版本；不要引入 UI kit（MUI、shadcn 等）覆蓋現有設計。
- 新套件先問；表單驗證用原生即可。
- 每次改完必跑：
  ```bash
  pnpm typecheck
  pnpm build
  ```
- 視覺檢查用 `node tools/screenshot.mjs`（會先滾動載入 lazy 圖片），或自己用 Playwright 截圖。
- **Windows 注意**：這台機器的 `pwsh` 是 PowerShell 5.1，`Set-Content -Encoding UTF8` 會寫入 BOM，`next build` 會報 `Unexpected token '﻿'`。改檔請用編輯器工具，或寫入後用 .NET `UTF8Encoding($false)` 去 BOM。
- 提交前把進度更新到 `AGENTS.md`（專案長期記憶），保持「頁面清單 / 已完成 / 待辦」一致。

---

## 10. 明確不要做的事

- ❌ 不要新增信用卡 / PayPal / Stripe 介面（法律上不可行）。
- ❌ 不要寫「服務已運作」「已救助 X 人」——這是**提案中**的服務。
- ❌ 不要編造捐款金額、合作夥伴、政府背書。
- ❌ 不要移除 footer 的 demo 聲明與照片版權頁。
- ❌ 不要改 `docs/` 內的簡報與研究檔。
- ❌ 不要把整站做成單頁 scroll（One-pager）——需求就是多頁站。

---

## 11. 完成定義（Definition of Done）

- [x] 14 個 route 全部存在，且每個都在三語下可開、無 404、無 console error。
- [x] News 列表 + 文章頁完成，至少 6 篇種子文章 × 3 語。
- [x] 首頁有 Latest updates 區塊。
- [x] Header 手機版是抽屜選單，含語言切換與 donate CTA。
- [x] `sitemap.xml`、`robots.txt`、每頁 OG metadata、hreflang 都存在。
- [x] 390px 寬無橫向滾動；表格可讀。
- [ ] Lighthouse mobile 達第 7 節門檻（尚未量測；不可用其他檢查代替分數）。
- [x] `pnpm typecheck` 與 `pnpm build` 通過，並附上桌面與手機截圖。
- [x] `AGENTS.md` 已更新頁面清單與進度。

---

## 12. 建議施工順序（2–3 天）

1. 先做 **News**（`lib/news.ts` + 列表 + 文章 + 3 語），因為它最缺、最有展示價值。
2. 再做 **Mission / How it works / Fleet**（把首頁已有的內容拆成獨立頁，首頁只留摘要）。
3. 接著 **Crypto（教學）/ Get involved / About / FAQ / Contact**。
4. 最後做 sitemap、OG、a11y 與 Lighthouse 收尾。

> 有疑問先問，不要自行改動第 1 節的三個前提與第 3 節的數字。其餘設計與文案細節可自行判斷，但必須維持同一套語氣：**冷靜、具體、不誇大、可驗證**。
