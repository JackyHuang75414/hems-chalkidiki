# HEMS Chalkidiki

A trilingual (EN / FR / EL) non-profit fundraising website for a proposed helicopter emergency medical service (HEMS) in Chalkidiki, Greece.

Built as the M2 Engineering Project at EFREI Paris (2026/27, Group 1).

## What it is

Chalkidiki has one public hospital for 2,918 km², and serious trauma cases are driven more than 130 km to Thessaloniki. The project proposes two medically equipped Airbus H145s and a 24/7 crew — free for patients, funded by donors.

Because the association is not yet a legal entity, the site **only designs for crypto donations** (ETH / USDC). That constraint is stated openly, and the site is built around a second idea: every donation should be verifiable by the people it protects. The treasury address, the ledger and the budget are published.

This is a **proposal and a demonstration**, not an operating service. No real donation is solicited. The new transaction flow is restricted to **Base Sepolia test assets**.

## Stack

- Next.js 15 (App Router) · React 19 · TypeScript
- Tailwind CSS v4
- wagmi + viem + TanStack Query for browser-wallet transactions
- Solidity 0.8.39 compiled with `solc`; no Foundry required
- No database: the transparency page reads contract events directly from Base Sepolia
- No tracking scripts, card processor, automatic monthly debit, or email backend

## Run in setup demo mode

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build && pnpm start
```

Without a deployed contract address, the donation form stays in an explicitly labelled setup demo and never opens a wallet. Existing treasury totals and ledger rows remain sample data.

Useful checks:

```bash
pnpm typecheck
node tools/contracts/build.mjs
node tools/contracts/smoke-test.mjs
node tools/verify-v4.mjs   # production server required on 127.0.0.1:3200
```

## Base Sepolia donation demo

The implemented flow is:

1. connect an injected browser wallet;
2. require and switch to Base Sepolia (`84532`);
3. send ETH, or approve the exact USDC amount and then send the donation in a second transaction;
4. wait for a successful transaction receipt;
5. show the actual transaction hash and BaseScan link;
6. read `DonationReceived` events on the transparency page, separately from sample rows.

See **[docs/BASE_SEPOLIA.md](docs/BASE_SEPOLIA.md)** for the complete deployment, environment, wallet and acceptance instructions. Contract-specific commands and security limitations are in **[contracts/README.md](contracts/README.md)**.

A real testnet run still requires a locally controlled test treasury, a testnet-only deployer with Base Sepolia ETH for gas, and test USDC for the USDC path. **No contract is deployed by this repository automatically, and no real testnet transaction is claimed until its hash and receipt are verified.**

## Structure

```
app/[locale]/          localized content routes, donation and transparency pages
components/            existing design system, wallet donation form, ledger table
contracts/             HEMSDonation source, reproducible artifacts, contract guide
lib/blockchain/        Base Sepolia chain/config, ABI, wagmi and event reader
lib/i18n/              en / fr / el dictionaries and page copy
lib/news.ts            six seed articles in three languages
lib/content.ts         immutable budget figures and clearly separated sample data
public/photos/         CC-licensed photography + credits.json
tools/contracts/       compile, deploy, check and contract smoke-test scripts
tools/verify-v4.mjs    95-check production regression suite
tools/verify-v5.mjs    mocked wallet/RPC integration checks (no real transactions)
tools/verify-v6.mjs    real-chain browser acceptance; requires funded local test account
docs/                  handover, Base Sepolia guide, research and Focus 5 deck
```

## Languages

Every page exists in English (default), French and Greek. `/` redirects to `/en`; the switcher keeps the current path and query.

## Notes

- Budget figures come from the 2024/25 budget study and the 2025/26 crypto fundraising study; do not silently alter them.
- Photography is CC BY / CC BY-SA via Wikimedia Commons; credits are listed at `/{locale}/legal#credits`.
- Sample treasury figures and sample ledger rows are never represented as live chain data.
- Monthly giving remains a manual pledge. No NFT receipt, email delivery, subscription backend, admin dashboard, or mainnet deployment is included in this slice.

## Team

Group 1 — EFREI Paris, M2 Engineering Project 2026/27.
