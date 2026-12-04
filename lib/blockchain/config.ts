import { isAddress, zeroAddress, type Address } from "viem";
import { baseSepolia } from "./chain";
import { treasury as demoTreasury } from "@/lib/content";

export const BASE_SEPOLIA_CHAIN_ID = baseSepolia.id;
export const BASESCAN_URL = "https://sepolia.basescan.org";

// Base documentation: https://docs.base.org/base-account/framework-integrations/wagmi/batch-transactions
export const DEFAULT_BASE_SEPOLIA_USDC =
  "0x036CbD53842c5426634e7929541eC2318f3dCF7e" as Address;

function publicAddress(value: string | undefined): Address | undefined {
  if (!value || !isAddress(value) || value === zeroAddress) return undefined;
  return value;
}

export const donationAddress = publicAddress(
  process.env.NEXT_PUBLIC_HEMS_DONATION_ADDRESS,
);
export const configuredTreasuryAddress = publicAddress(
  process.env.NEXT_PUBLIC_HEMS_TREASURY_ADDRESS,
);
export const usdcAddress =
  publicAddress(process.env.NEXT_PUBLIC_HEMS_USDC_ADDRESS) ??
  DEFAULT_BASE_SEPOLIA_USDC;

export const treasuryAddress = configuredTreasuryAddress ?? demoTreasury.address;
export const donationConfigured = Boolean(donationAddress && configuredTreasuryAddress);

export const baseSepoliaRpcUrl =
  process.env.NEXT_PUBLIC_HEMS_RPC_URL ?? baseSepolia.rpcUrls.default.http[0];

export function addressExplorer(address: string): string {
  return `${BASESCAN_URL}/address/${address}`;
}

export function transactionExplorer(hash: string): string {
  return `${BASESCAN_URL}/tx/${hash}`;
}
