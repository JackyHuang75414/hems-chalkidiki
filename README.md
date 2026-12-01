# HEMS Chalkidiki

A trilingual (EN / FR / EL) non-profit fundraising website for a proposed helicopter emergency medical service (HEMS) in Chalkidiki, Greece.

Built as the M2 Engineering Project at EFREI Paris (2026/27, Group 1).

## What it is

Chalkidiki has one public hospital for 2,918 km², and serious trauma cases are driven more than 130 km to Thessaloniki. The project proposes two medically equipped Airbus H145s and a 24/7 crew — free for patients, funded by donors.

Because the association is not yet a legal entity, the site **only accepts crypto** (ETH / USDC on Base). That constraint is stated openly, and the site is built around a second idea: every donation should be verifiable by the people it protects. The treasury address, the ledger and the budget are published.

This is a **proposal and a demonstration**, not an operating service. No donation is currently solicited.

## Stack

- Next.js 15 (App Router) · React 19 · TypeScript
- Tailwind CSS v4
- No database, no tracking scripts, no payment provider yet

## Run it

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build && pnpm start
```

Useful checks:

```bash
pnpm typecheck
node tools/verify-v4.mjs   # needs the server on 127.0.0.1:3200
```

## Structure

```
app/[locale]/          routes: home, mission, how-it-works, fleet, crypto,
                       donate, transparency, news, get-involved, about,
                       faq, contact, legal (+ news feeds, OG images)
components/            header, footer, page blocks, forms, news cards
lib/i18n/              en / fr / el dictionaries and page copy
lib/news.ts            six seed articles in three languages
lib/content.ts         budget, treasury and ledger figures (single source)
public/photos/         CC-licensed photography + credits.json
docs/                  handover spec, research notes, Focus 5 deck
```

## Languages

Every page exists in English (default), French and Greek. `/` redirects to `/en`; the switcher keeps the current path.

## Notes

- Figures come from the 2024/25 budget study and the 2025/26 crypto fundraising study.
- Photography is CC BY / CC BY-SA via Wikimedia Commons; credits are listed at `/{locale}/legal#credits`.
- Treasury address and ledger are demonstration data until the contract is deployed.

## Team

Group 1 — EFREI Paris, M2 Engineering Project 2026/27.
