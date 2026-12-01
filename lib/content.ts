export const eur = (n: number) => `€${n.toLocaleString("en-GB")}`;

export const eurShort = (n: number, digits = 1) =>
  n >= 1_000_000
    ? `€${(n / 1_000_000).toFixed(digits)}M`
    : `€${(n / 1_000).toFixed(0)}k`;

/** Budget lines: values only. Labels live in each locale dictionary (budget.capex / budget.opex). */
export const capexValues = [17_000_000, 3_105_000, 2_078_758, 232_520] as const;
export const opexValues = [1_201_552, 101_000, 457_403, 209_500, 5_774] as const;

export const capexTotal = capexValues.reduce((sum, v) => sum + v, 0);
export const opexTotal = opexValues.reduce((sum, v) => sum + v, 0);

export const tierAmounts = [100, 210, 835] as const;

export const treasury = {
  address: "0x7A2f9C41bE6d85A0c3F1e7B2d94C6a8E5f30B1d7",
  short: "0x7A2f…B1d7",
  network: "Base",
  asset: "ETH · USDC",
  raised: 18_420,
  goal: 1_975_229,
  donors: 64,
  paidOut: 100_340,
} as const;

export type LedgerPurpose = "ops" | "monthly" | "medication" | "general" | "hour";

export type LedgerRow = {
  date: string;
  amount: string;
  asset: "ETH" | "USDC";
  from: string;
  purpose: LedgerPurpose;
  hash: string;
};

export const ledger: LedgerRow[] = [
  { date: "26 Nov 2026", amount: "0.0412", asset: "ETH", from: "0x8f3c…2a41", purpose: "ops", hash: "0x9d2e…7c11" },
  { date: "25 Nov 2026", amount: "250.00", asset: "USDC", from: "0x3a90…9b7e", purpose: "monthly", hash: "0x51af…08d2" },
  { date: "24 Nov 2026", amount: "100.00", asset: "USDC", from: "0x77d1…4c05", purpose: "medication", hash: "0x2c88…5e9a" },
  { date: "24 Nov 2026", amount: "0.0150", asset: "ETH", from: "0xbe42…11f7", purpose: "general", hash: "0x8a10…3bb4" },
  { date: "23 Nov 2026", amount: "835.00", asset: "USDC", from: "0x5e0a…d7c2", purpose: "hour", hash: "0x64f2…aa90" },
  { date: "22 Nov 2026", amount: "50.00", asset: "USDC", from: "0x19c6…8e30", purpose: "general", hash: "0x0b77…c412" },
];

/** Budget vs actual, in EUR, aligned with budget.opexLabel order. */
export const budgetVsActual = [
  { budget: 1_201_552, actual: 84_200 },
  { budget: 101_000, actual: 0 },
  { budget: 457_403, actual: 12_400 },
  { budget: 209_500, actual: 3_100 },
  { budget: 5_774, actual: 640 },
] as const;
