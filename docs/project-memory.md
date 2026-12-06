# HEMS 專案詳細檔案（docs/project-memory.md）

本檔是 `AGENTS.md` 的詳細版：背景、數字、架構決策與合規研究骨架。改動重大決策時兩份一起更新。

---

## 1. 專案定位

| 項目 | 內容 |
|---|---|
| 學校 | EFREI Paris（工程師學校，M2 階段） |
| 課程 | M2 Engineering Project（PRJ），2026/27 |
| 題目 | HEMS — Fundraising（募款基礎建設） |
| 服務對象 | 希臘 Chalkidiki 半島的非營利直升機緊急醫療服務 |
| 前作 | 2024/25 預算研究（M1）、2025/26 NFT 加密募款原型（M2） |
| 本屆核心 | 真的能收錢的網站＋伺服器（FIAT + Crypto）與合規設計 |

利害關係人：指導教授、Chalkidiki 地方醫療/市政、潛在捐款人（居民＋觀光客）、大額捐款人/基金會、希臘非營利監管機關。

### 1.1 目前實作狀態（2026-12-06 Base Sepolia slice）

- `contracts/HEMSDonation.sol` 是 immutable treasury/USDC forwarder：`donateETH(bytes32)`、`donateUSDC(uint256,bytes32)` 與 `DonationReceived` event；無 owner、withdraw、pause、upgrade 或任意呼叫。編譯與部署工具在 `tools/contracts/`，重現資料在 `contracts/artifacts/`。
- 前端使用 wagmi injected connector，只允許 Base Sepolia (`84532`)。未設定合約時維持明示 setup demo；設定後才要求連接錢包。ETH 一筆交易；USDC 先精確額度 approve，再由使用者第二次確認 donation。
- 完成頁必須等到 success receipt，顯示完整 transaction hash 與 BaseScan 連結。透明頁以 `HEMS_DEPLOYMENT_BLOCK` 為起點直接讀取合約事件，live rows/totals 與六筆 sample rows 分開；RPC 或設定失敗不得用 sample 冒充 live。
- 指示性歐元換算不是 oracle，也不會寫入鏈上。月捐仍是手動 pledge；receipt email 不儲存、不寄送。
- 合約 compile/smoke tests、TypeScript、production build、57 routes/95 項 production checks，以及本機 mock wallet/RPC 整合測試均已執行。**mock transaction 不是真實測試網交易；目前沒有可聲稱的部署地址或真實捐款 hash。**
- 本機已在被 Git 忽略的 `.env.local` 產生獨立 testnet-only deployer／treasury，私鑰未輸出到聊天或 Git；2026-12-06 透過真實 RPC 確認 deployer 的 Base Sepolia ETH 與 canonical USDC 餘額皆為 0。尚需 gas、test USDC、合約地址與 deployment block；完整步驟見 `docs/BASE_SEPOLIA.md`。
- `tools/verify-v6.mjs` 已加入真實鏈上瀏覽器驗收程序：使用真實 RPC／receipts／events／canonical USDC Transfer，不用 mock；需 `HEMS_REAL_TESTNET_CONFIRM=YES` 才會發送交易，並先檢查 chain、部署碼、immutable addresses、餘額與 allowance。**目前僅驗證語法與未授權時不發送交易的安全 guard，尚未執行真實捐款。** 私鑰/助記詞不得貼到聊天或 Git。
- 公開 test donor 是 `0xEc06531Dfb51Ea8E7a0CB11D5721749DcFB3dB80`；至少需 0.00232 Base Sepolia ETH＋5 canonical USDC，建議由現有測試錢包轉入 0.01 ETH＋10 USDC 以保留 gas 餘裕。2026-12-06 確認 Circle faucet 使用 reCAPTCHA、Superchain 要登入且使用 reCAPTCHA、Chainlink native ETH 要 Ethereum Mainnet ≥1 LINK、Triangle 服務暫停；這些 claim 均未完成，也不得繞過驗證或使用主網資產門檻。

## 2. 醫療與地理背景（網站「Why」頁素材）

- 全區 2,918 km²、人口 105,908（2011 普查），人口密度 36.29 人/km²（德國 234.90）。
- **唯一公立醫院在 Polygyros**；其餘為 Kassandra、Agios Nikolaos（Sithonia）、Ouranopoli（Athos）、Nea Madytos 的小型健康中心。
- 大型醫院全在 Thessaloniki：Papageorgiou、Diabalkaniko、Agios Dimitrios、Agios Pavlos。
- 僅 10% 人口距醫院 <10 分鐘；陸路救護 30–45 分鐘，山區/旺季常 >90 分鐘；Sithonia → Thessaloniki 約 +130 km。
- 現有空中資源＝希臘空軍與消防隊直升機（平時打火），夏季火災與觀光客同時湧入造成資源衝突，實際很少被派遣。
- 現況痛點：重傷患常以私家車後送；醫師因流程層級多、成本高而不願申請 HEMS。
- 服務設計：365 天、24 小時、3 班輪值；私有非營利組織，納入希臘緊急醫療體系但仍可接受個別醫師直接呼叫；設醫療監督委員會審查派遣品質。

## 3. 預算（2024/25 M1 研究結論）

### 3.1 結構
- **CAPEX**（一次性）：直升機、機棚、倉庫、辦公/宿舍、網路、衛星電話、土地、營運準備金、翻修/更換準備。
- **固定 OPEX**：保險（不動產＋機體）、人事薪資。
- **變動 OPEX**：直接操作成本（DOC，含燃油）、宣傳、藥品、醫療耗材。
- 5 年總額 = 1 × CAPEX + 5 × OPEX ≈ **€45.8M**；年度需求 ≈ **€4.67M**。

### 3.2 CAPEX 四方案
| 方案 | 機隊 | 總額 |
|---|---|---|
| 1 | 2 × 新 H145 | €22,416,277 |
| 2 | 1 × 新 H145 | €12,876,899 |
| 3 | 2 × 二手 H145 | €15,216,278 |
| 4 | 1 × 二手 H145 | €9,276,899 |

細項（2 新機方案）：機體 2×€8.5M＝€17M、機棚 €810k（900 m² × €900）、倉庫 €720k（500 m²）、辦公+宿舍 €1,575k（700 m²）、網路 €20k、衛星電話 3×€2,970＝€8,910、土地 €203,610（2,000 m²）、營運準備金 €1,413,998、翻修更換 €664,760。

### 3.3 OPEX
| 項目 | 2 機/年 | 1 機/年 |
|---|---|---|
| 固定合計 | €1,302,552 | €929,034.66 |
| 變動合計 | €672,677.19 | €393,975.69 |
| **年度合計** | **€1,975,229.18** | **€1,323,010.35** |

固定明細（2 機）：機師 2×€307,720、醫師 3×€318,888、急救員 4×€251,440、機務 3×€274,504、行政 €49,000、不動產保險 €1,000、機體保險 €100,000。
變動明細（2 機）：DOC €457,403（€835.44/飛行小時 ×273.75h ×2）、宣傳 €5,774.19、藥品 €109,500（€100×1,095）、醫療耗材 €100,000（€50k/機）。

### 3.4 任務量模型
- 以 DRF 2023（37,932 次/31 基地）按人口密度比例推得 5,862 次/年 → 不合理。
- 按面積比例 309 次、按人口比例 48 次 → 皆偏低。
- 最終採訪巴黎急救員（每日 1–3 次）＋觀光季人口膨脹（6–8 月 +410,000 日訪客 ≈ 本地 487%）→ 假設每日 3 次，**1,095 次/年**。
- 航程模型：把 Chalkidiki 視為圓、直徑 61 km，H145 時速 241 km/h → 每趟 0.25 h（15.2 分鐘）→ **273.75 飛行小時/年**。
- 觀光季：5 月–10 月初約 1,000,000 入境旅客。

### 3.5 募款結論
- €10M 募款：2 機方案僅剩 €4.07M 買機（不可行）；1 機方案剩 €6.03M（勉強，需壓低機價與地面設施）。
- €15M 募款：1 機新機可行；2 機只能用二手。
- 策略：**CAPEX 靠大額捐款人/基金會；OPEX 靠大眾與觀光客小額捐款**。

## 4. 2025/26 NFT 原型（技術前作）

### 4.1 商業模式
- 固定價格分級的 NFT（捐款級別），捐款人自選層級；收入＝NFT 銷售。
- 成本＝藝術創作、行銷、技術開發。
- 價值主張：透明、可追蹤、技術信任、低門檻。
- 風險：認知不足（美國成人僅 ~4% 持有過 NFT）、詐騙觀感（大量 NFT 專案被判定為詐欺）→ 以「捐款人自行 mint＋合約可審計」降低信任風險。

### 4.2 合約設計
```
MintContract  is ERC721, Ownable
  mintPrice = 0.001 ether; nextTokenId = 1; dataURI = ipfs://bafkrei...
  mint(): require(isMintEnabled) → require(isAllowed(msg.sender))
          → require(msg.value >= mintPrice) → _safeMint → emit Donation
          → accounting.recordDonation(...)

PermissionControl: roles(Admin/Donor), promoteToAdmin(), toggleMintPermission(),
                   setUserPermission(), isAdmin()

Accounting: onlyOwner / onlyMintContract; setMintContract();
            recordDonation() → totalRaised += amount; totalTokens += 1
```
- 因 import 失敗改用 `IPermission` / `IAccounting` 介面。
- 環境：Remix + 虛擬帳戶；metadata 與圖片上傳 Pinata 取得 IPFS URI。
- 缺口：`withdraw()` 撥款、Treasury 合約、治理、前端與後端全缺。

### 4.3 我們可改良的點
- 用 Hardhat/Foundry + OpenZeppelin 正確 import，補測試覆蓋率。
- 加 `withdraw()`/`release()`、多重簽（Safe）控管 treasury、事件索引（The Graph 或自建 indexer）。
- 部署到 Base Sepolia（低費用、EVM 相容）並在網站顯示鏈上交易紀錄（透明度頁）。

## 5. 本屆要做什麼

### 5.1 網站資訊架構（建議）
1. **Home**：一句話使命 + 緊急數據（10%/30–45min/130km）+ 募款進度條 + 立即捐款 CTA。
2. **The Mission / Why Chalkidiki**：地圖、醫療資源落差、現有服務缺口。
3. **How It Works**：派遣流程、醫療監督委員會、與公立 EMS 的關係。
4. **Budget & Transparency**：CAPEX/OPEX 圖表（用第 3 節數字）、每飛行小時成本、資金運用、鏈上帳本連結。
5. **Donate**：金額預設（€25/€50/€100/€250/自訂）、一次性/月捐、FIAT（卡/Sepa）與 Crypto 兩條路徑、NFT 層級說明。
6. **NFT Collection**：層級、artwork、mint 狀態、合約地址。
7. **Impact / Reports**：任務數、飛行時數、受益人數、年度報告 PDF。
8. **Legal & Compliance**：組織登記、募款許可、隱私政策（GDPR）、退款政策、加密資產風險聲明。
9. **Contact / Partners**。

### 5.2 系統架構（待定案）
```
web (Next.js)  ──►  server (API: donations, receipts, webhooks, admin)
                      ├─► FIAT PSP (Stripe/Mollie) webhook
                      ├─► chain indexer (合約事件 → DB)
                      └─► DB (donations, donors, receipts, audit_log)
contracts (Solidity) ──► Base Sepolia / mainnet
```
需要設計的資料表：`donors`、`donations`(id, channel, amount, currency, fx_rate, tx_hash, status)、`nfts`、`receipts`、`audit_log`、`campaigns`。
關鍵非功能需求：捐款流程可重放/冪等（webhook 重送）、金額與匯率稽核軌跡、GDPR 最小化蒐集、PCI 不落地（用 PSP hosted checkout）。

### 5.3 FIAT 金流選項（待調研比較）
- Stripe（EU 支援、Checkout + Payment Links、subscription 可做月捐）
- Mollie（歐洲、iDEAL/Sepa、對非營利友善）
- Adyen / PayPal Giving
- 需確認：非營利組織主體（希臘/法國）才能開商戶號；沙盒先跑。

### 5.4 合規清單（需研究後填入法源）
- [ ] 組織型態：希臘非營利（σωματείο / ΑΜΚΕ）或法國 association loi 1901？跨境募款許可？
- [ ] 募款許可與公開勸募申報（希臘/歐盟各國規定不同）
- [ ] GDPR：捐款人個資、Cookie 同意、資料保存期限、DPIA
- [ ] 收據與稅務：捐款收據格式、可扣抵性（希臘/法國不同）
- [ ] AML/KYC：大額捐款門檻、PEP 篩查、加密資產 Travel Rule
- [ ] MiCA / 加密資產服務商規範：是否構成 CASP、是否需執照
- [ ] 消費者保護：退款、冷靜期、加密捐款不可逆的告知義務
- [ ] 無障礙（WCAG 2.1 AA）與多語（EN/FR/EL）

## 6. 風險
| 風險 | 影響 | 對策 |
|---|---|---|
| 題目組別未確認 | 做錯方向 | 先問指導教授/組員 |
| 真實金流需法人與銀行帳戶 | 無法上線收 FIAT | 用 PSP 沙盒 + 明確標示 demo 模式 |
| 加密貨幣波動 | 募款金額不確定 | 即時換算、可設穩定幣（USDC） |
| 法規研究深度不足 | 報告失分 | 引用 EU/希臘官方文件，找教授確認 |
| 時間不足 | 功能做不完 | MVP 優先：首頁 + 捐款流程 + 透明度頁 |

## 7. 里程碑（草案，待與組員對齊）
1. **M0** 確認組別/技術棧/分工、建立 repo 與 CI。
2. **M1** 設計系統（色彩/字體/元件）＋首頁與 Mission 頁靜態版。
3. **M2** 捐款流程 UI + 後端 API + Stripe 沙盒端到端。
4. **M3** 合約重寫與部署測試網 + 前端 mint + 鏈上紀錄頁。
5. **M4** 合規文件、無障礙/多語、部署上線、演示腳本。
6. **M5** 報告（Overleaf）與答辯。

## 8. 名詞表
- **HEMS**：Helicopter Emergency Medical Service，直升機緊急醫療服務。
- **CAPEX / OPEX**：資本支出 / 營運支出。
- **DOC**：Direct Operating Cost，直接操作成本。
- **PSP**：Payment Service Provider，金流服務商。
- **DRF / RFDS**：德國直升機救援組織 / 澳洲皇家飛行醫生服務（標竿）。
- **MiCA**：EU Markets in Crypto-Assets Regulation。
