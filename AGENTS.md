# HEMS 畢業設計 — 專案記憶 (AGENTS.md)

> 這個檔案是本專案的長期記憶，每次新對話開始時自動載入。內容若與 `docs/project-memory.md`（詳細版）衝突，以詳細版為準並回頭修正此檔。

## 1. 一句話

EFREI Paris **M2 Engineering Project 2026/27**：替希臘 **Chalkidiki（哈爾基迪基）** 的**非營利直升機緊急醫療服務 HEMS** 建置一套**可實際收受捐款的網站＋伺服器（加密貨幣：ETH/USDC on Base）**，並提出歐盟/希臘法規合規的募款設計。

**HEMS = Helicopter Emergency Medical Service（直升機緊急醫療服務），不是 Home Energy Management System。** 不要搞錯。

## 2. 交付物（教授原始要求）

出自 `20261102_M2Projects_HEMS[32].pdf`（兩組題目都列在同一份 brief；**我們是組 1**）：

- **組 1 — HEMS**：Website + Server；Donations（FIAT + Crypto）；功能演示。
- **組 2 — Non-Profit Fundraising Platform**：可呈現多個非營利專案、以加密貨幣募款的平台；歐盟法規合規研究；Overleaf 文件。

共通任務：架設 web server 與網站 → 設計合法合規的募款流程 → 串接真實金流（FIAT + Crypto）→ 測試與演示。

## 3. 專案背景（三份歷史資料）

| 檔案 | 年份/階段 | 內容 |
|---|---|---|
| `202425_M1BudgetFlyingDoctors_BudgetEstimate.pdf` | 2024/25 M1 | 21 頁預算研究：CAPEX / 固定 OPEX / 變動 OPEX，5 年 €45.8M |
| `202425_M1BudgetFlyingDoctors_Poster.pdf` | 2024/25 M1 | 法文海報：€4.67M/年、NFT＋小額捐款互補 |
| `202526_M2Engineering_HEMS_QiruiMA.pdf` | 2025/26 M2 | NFT 募款白皮書＋Solidity 原型（ERC721 + Ownable，Remix，IPFS/Pinata） |
| `20261102_M2Projects_HEMS[32].pdf` | 2026/27 | 本屆題目與交付要求 |

原始文字萃取在 `docs/source-text/`（用 `tools/extract_pdfs.py` 重新產生）。

## 4. 關鍵數字（網站文案與 KPI 會用到）

- 服務區域：Chalkidiki 2,918 km²，人口 105,908（2011）；唯一公立醫院在 **Polygyros**；重傷須後送 **Thessaloniki（+130 km）**。
- 僅 10% 人口能在 10 分鐘內抵達醫院；陸路救護反應 30–45 分鐘，山區常 >90 分鐘。
- 5 年總預算 **€45.80M**；單年運作需求約 **€4.67M**。
- 方案：Airbus **H145** ×2（新機 €8.5M/架，含醫療改裝）；基地在 **Nea Moudania** 小機場。
- CAPEX 總額：2 新機 €22,416,277／1 新機 €12,876,899／2 二手 €15,216,278／1 二手 €9,276,899。
- 固定 OPEX：2 機 €1,302,552/年；1 機 €929,034.66/年。
- 變動 OPEX：2 機 €672,677.19/年；1 機 €393,975.69/年。
- 任務量 **1,095 次/年**、飛行 **273.75 小時/年**（每次約 15.2 分鐘）。
- 人事：機師 ×2、醫師 ×3（1 機方案 ×2）、急救員 ×4（×2）、機務 ×3（×2）、行政 ×1。
- 募款策略：CAPEX 靠大額捐款人；OPEX 靠大眾/觀光客小額捐款（≈€1.3M–1.98M/年）。

## 5. 既有技術原型（可直接沿用/重寫）

- 三個 Solidity 合約：`MintContract`（ERC721 + Ownable，min 0.001 ETH，`_safeMint` + `Donation` event）、`PermissionControl`（admin/捐贈者角色、全域 mint 開關、逐位址白名單）、`Accounting`（每人代幣數與捐款總額、僅 mint 合約可寫）。
- 介面解耦：`IPermission` / `IAccounting`（因套件 import 失敗而改用 interface）。
- NFT metadata 存 IPFS（Pinata），`dataURI` 指向單一 `metadata.json`。
- 已知缺口（未來工作）：`withdraw()` 撥款到 treasury、Treasury 合約、治理機制、後端/前端完全沒有。

## 6. 我們要做的事（本屆）

1. **網站前端**：品牌形象、服務介紹、影響力數據、捐款流程、透明度/帳目頁、法規與聯絡頁。
2. **後端/伺服器**：捐款 API、金流 webhook、收據、稽核日誌、管理後台。
3. **金流**：Crypto（ETH/USDC on Base、錢包連結、合約互動）；FIAT 因無法人實體暫不可行。
4. **合規**：非營利組織型態、募款許可、GDPR、收據/稅務、加密資產（MiCA）、KYC/AML 門檻。
5. **演示**：端到端可跑的捐款流程 + 文件（Overleaf）。

## 7. 工作約定

- 語言：與使用者以**繁體中文**溝通；網站已三語（EN 預設 / FR / EL），**簡報與文件一律英文**（國際組，老師不講法語）。
- 回覆風格：直接給結論與可執行步驟，不要長篇鋪陳。
- 修改前先讀檔；優先用 `edit` 做局部修改。
- 不提交任何金鑰/助記詞/`.env`；合約私鑰只存在測試網 faucet 帳戶。
- 主要開發在 **Sepolia / Base Sepolia 測試網**，主網部署只在明確要求時做。
- 文件與程式碼註解用英文；給使用者的說明用中文。

## 8. 已確認的決策（2026-11-27 更新）

**策略轉向（法律與信任）**
- ✅ **只收加密貨幣**：因法律原因無法使用信用卡/PayPal/SEPA。原因：尚無法人實體 → 無法開立 merchant account。網站必須明說「為何不能用卡」，不要假裝有卡。
- ✅ **全流程透明**作為核心賣點：希臘當地腐敗觀感 → 居民要的是「我怎麼驗證」，不是「捐多少」。因此主打公開金庫地址、逐筆交易、預算 vs 實際、獨立醫療委員會。
- ✅ 鏈：**Base**；資產 **ETH + USDC**（USDC 為預設，避免波動）；最低 0.001 ETH；捐款憑證 ERC-721。

**設計**
- ✅ **希臘藍白**：`navy #06263f`、`blue #0b5ca8`、`white`、`tint #eef4fa`；不再使用紅色 accent。
- ✅ 使用真實照片（Wikimedia Commons，CC BY / CC BY-SA），版權資訊在 `/legal#credits`，原始清單 `public/photos/credits.json`。
- ✅ 版面：大圖 hero + 編輯式排版 + 等寬數字；字體 Inter / Newsreader / JetBrains Mono。
- ✅ **三語**：English（預設）/ Français / Ελληνικά，路由 `/{locale}/...`，middleware 將 `/` 導向 `/en`；字典在 `lib/i18n/*.ts`。
- ✅ **簡報一律英文**（國際組，老師不講法語）。

## 9. 待確認

- [ ] 部署環境（VPS / Vercel / 學校伺服器）與網域。
- [ ] 團隊成員分工、截止日期。
- [ ] 導師姓名（簡報封面目前只寫 Group 1）。
- [ ] 要採用哪種法人形式（希臘協會 / 法國 fondation / fiscal sponsor）。
- [ ] 是否已有 Stripe/Mollie 以外的替代方案（若之後取得法人）。
- [ ] 報告（Overleaf）模板與章節分工。

## 10. 目前進度（2026-12-06 v5 / Base Sepolia slice）

**網站（14 route、三語、57 個內容頁＋6 個本地化 feed）**
| 路由 | 內容 |
|---|---|
| `/{locale}` | Hero、信任帶、The gap、The plan、Costs、Why crypto、Ledger 預覽、Donate、Accountability、**Latest updates**、Closing CTA |
| `/{locale}/mission` | 地理落差、服務對象、「這不是什麼」 |
| `/{locale}/how-it-works` | 四步派遣、臨床治理、安全與維修 |
| `/{locale}/fleet` | H145 規格、基地選址、機隊與人員 |
| `/{locale}/crypto` | 為何不能收卡、捐款去向、USDC/ETH、不可逆提醒 |
| `/{locale}/donate` | 未設定時為 setup demo；設定後連接 injected wallet、強制 Base Sepolia、ETH/USDC 捐款、精確 USDC approve＋第二次確認、success receipt、完整 hash/BaseScan；月捐仍是手動 pledge |
| `/{locale}/transparency` | 直接讀取 `DonationReceived` 的 live rows/totals，與 sample rows 分開；完整 BaseScan 連結；預算 vs 實際仍是 demo；RPC/設定失敗不混入假資料 |
| `/{locale}/news` | 新聞列表、分類篩選、RSS／JSON feed、訂閱 UI（demo，不寄送不儲存） |
| `/{locale}/news/feed.xml`、`feed.json` | 三語 RSS 2.0／JSON Feed 1.1，各 6 篇 |
| `/{locale}/news/[slug]` | 6 篇 × 3 語；作者、圖說、小標、前後篇、相關文章、複製連結、動態 OG 圖 |
| `/{locale}/get-involved` | 志工、企業、自行募款、基金會 |
| `/{locale}/about` | 團隊、治理、法人進度 |
| `/{locale}/faq` | 10 題、三類、`<details>` 手風琴 |
| `/{locale}/contact` | 表單（demo）＋三個信箱 |
| `/{locale}/legal` | GDPR、捐款條款、募款政策、加密資產揭露、imprint、照片版權 |
| `/sitemap.xml`、`/robots.txt` | 含三語 alternate |

**簡報**：`docs/HEMS_Focus5_Project_and_Risk.pptx`（11 頁，**英文**），由 `tools/build_deck_en.py` 產生。

驗證：合約 compile/smoke tests 通過；`node tools/verify-v4.mjs` 共 **95 項、0 失敗、0 console error**；`node tools/verify-v5.mjs` 的本機 mock wallet/RPC 驗證共 **12 項、0 失敗、0 console error**，含錯誤網路、ETH、精確 USDC 兩階段交易、完整 hash、100 USDC 帳本格式與 390px。截圖與 JSON 在 `_screenshots/`。**mock 測試不是真實鏈上交易；目前尚無部署地址或真實捐款 hash。** 實際部署/驗收依 `docs/BASE_SEPOLIA.md`。本機被 Git 忽略的 `.env.local` 已產生 testnet-only deployer／treasury，但 2026-12-06 真實 RPC 確認 ETH／USDC 餘額皆為 0。`tools/verify-v6.mjs` 是真實 RPC／鏈上交易驗收腳本，需明確 `HEMS_REAL_TESTNET_CONFIRM=YES`；目前僅通過語法與安全 guard 檢查，尚未執行真實捐款。Lighthouse 分數尚未量測。

## 11. Focus n°5 簡報結構（2026-11-27 14:00）

1. Cover 2. What it is for（90 min by road vs 15 by air）3. Customer need（3 personas + honest status: no interviews yet）4. Benchmark（DRF / RFDS / UK air ambulances / The Giving Block / Endaoment / GoFundMe）5. Three layers 6. Prototype screenshots 7. Project management（5 milestones, 4 roles, Monday）8. **Risk #1：cannot collect a euro**（cause/impact/response + KPIs + €5k alert threshold）9. **Risk #2：distrust** 10. Risk register（6）11. Next steps + 3 questions for the mentor

## 12. 目錄結構

```
AGENTS.md                     # 本檔（自動載入的長期記憶）
docs/project-memory.md        # 詳細專案檔案
docs/HANDOVER_KIMI.md         # 前端交接規格（Kimi）：14 頁 IA、News 規格、驗收標準
docs/BASE_SEPOLIA.md           # Base Sepolia 部署、真實錢包驗收與 mock 測試手冊
docs/HEMS_Focus5_Project_and_Risk.pptx # Focus 5 簡報（英文）
docs/source-text/*.txt        # 4 份 PDF 的文字萃取
app/[locale]/                 # Next.js App Router 頁面、feed route handlers、OG/Twitter image
app/favicon.ico               # 16/32/48 ICO；另有 icon.svg、icon.png、apple-icon.png
lib/i18n/                     # en/fr/el 主字典、pages/（各頁文案）、config、metadata
lib/news.ts                   # 6 篇新聞 × 3 語（title/excerpt/body/sectionTitle/imageCaption）
middleware.ts                 # 無 locale 前綴時導向 /en
app/sitemap.ts, app/robots.ts # SEO
components/                   # header（含手機抽屜）/ footer / brand / budget-bars / donate-form
                              # page-blocks（PageHero/Steps/Cards/CtaBand）/ news-card / contact-form
lib/content.ts                # 內容與數據的單一來源（含 ledger 範例、treasury、tiers）
lib/blockchain/               # Base Sepolia chain/config、ABI、wagmi、直接事件帳本
contracts/                    # HEMSDonation、可重現 artifacts、部署/檢查說明
public/photos/                # 照片 + credits.json（CC 授權）
tools/build_deck_en.py        # 重新產生英文簡報
tools/extract_pdfs.py         # 重新萃取 PDF 文字
tools/screenshot.mjs          # 舊版桌面/手機截圖（會先滾動載入 lazy 圖片）
tools/verify-v4.mjs           # 正式版 95 項驗證＋v4 截圖（伺服器須在 127.0.0.1:3200）
tools/verify-v5.mjs           # mock injected wallet/RPC 整合驗證（不發送真實交易）
tools/verify-v6.mjs           # 真實 Base Sepolia RPC／鏈上交易瀏覽器驗收（需測試幣與明確授權）
tools/contracts/              # solc 編譯、Base Sepolia 部署、read-only 檢查、smoke tests
tools/build_icons.py          # 重新產生 ICO、512 PNG 與 180 Apple icon
_screenshots/                 # 截圖與 verification-v4/v5/v6.json（gitignore）
*.pdf                         # 原始資料（勿改動）
```

本切片不新增後端 DB/indexer、NFT、自動扣款、email backend 或管理後台。合約使用 npm `solc@0.8.39`，不需要 Foundry；真實部署步驟見 `docs/BASE_SEPOLIA.md`。

**前端交接**：2026-11-27 起由 Kimi 接手前端擴充，規格見 `docs/HANDOVER_KIMI.md`（14 頁、News 列表＋文章頁、三語、驗收清單）。接手者不得改動本檔第 8 節的三個前提與第 4 節的數字。

## 13. 環境注意事項

- 這台機器 `pwsh` 實際是 **Windows PowerShell 5.1**：`Set-Content -Encoding UTF8` 會寫入 BOM，`next build` 會因此報 `Unexpected token '﻿'`。改檔請用 `write`/`edit` 工具，或寫入後用 .NET `UTF8Encoding($false)` 去 BOM。
- 中文路徑（`D:\软件工程\...`）在命令輸出中顯示為亂碼，不影響功能。
- 截圖用本機 Chrome；`next/image` 為 lazy，整頁截圖前必須先滾動，否則圖片區塊是空白。
- 簡報用 Python `python-pptx` 產生，驗證用 `office_render` 逐頁看。