import {
  createPublicClient,
  formatUnits,
  hexToString,
  http,
  zeroAddress,
  type Address,
  type Hash,
  type Hex,
} from "viem";
import { baseSepolia } from "./chain";
import { donationReceivedEvent } from "./abi";
import {
  baseSepoliaRpcUrl,
  donationAddress,
  donationConfigured,
  usdcAddress,
} from "./config";
import type { LedgerPurpose, LedgerRow } from "@/lib/content";
import type { Locale } from "@/lib/i18n/config";

export type ChainLedgerRow = LedgerRow & {
  transactionHash: Hash;
  logIndex: number;
};

export type ChainLedger = {
  status: "unconfigured" | "ready" | "error";
  rows: ChainLedgerRow[];
  donationCount: number;
  uniqueDonors: number;
  totals: { ETH: string; USDC: string };
};

type RawDonation = {
  transactionHash: Hash;
  blockNumber: bigint;
  logIndex: number;
  donor: Address;
  asset: Address;
  amount: bigint;
  reference: Hex;
};

const EMPTY_LEDGER: ChainLedger = {
  status: "unconfigured",
  rows: [],
  donationCount: 0,
  uniqueDonors: 0,
  totals: { ETH: "0", USDC: "0" },
};

function tokenAmount(value: bigint, decimals: number): string {
  const formatted = formatUnits(value, decimals);
  if (!formatted.includes(".")) return formatted;
  return formatted.replace(/0+$/, "").replace(/\.$/, "") || "0";
}

function shortHash(hash: string): string {
  return `${hash.slice(0, 8)}…${hash.slice(-6)}`;
}

function purposeFromReference(reference: Hex): LedgerPurpose {
  try {
    return hexToString(reference).replace(/\0/g, "") === "HEMS_MONTHLY"
      ? "monthly"
      : "general";
  } catch {
    return "general";
  }
}

function deploymentBlock(): bigint {
  const value = process.env.HEMS_DEPLOYMENT_BLOCK;
  if (!value || !/^\d+$/.test(value)) {
    throw new Error("HEMS_DEPLOYMENT_BLOCK is required for a complete event scan.");
  }
  return BigInt(value);
}

export async function getChainLedger(locale: Locale = "en"): Promise<ChainLedger> {
  if (!donationConfigured || !donationAddress) return EMPTY_LEDGER;

  const dateFormatter = new Intl.DateTimeFormat(locale === "en" ? "en-GB" : locale, {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });

  try {
    const client = createPublicClient({
      chain: baseSepolia,
      transport: http(process.env.HEMS_RPC_URL ?? baseSepoliaRpcUrl),
    });
    const [latestBlock, firstBlock] = await Promise.all([
      client.getBlockNumber(),
      Promise.resolve(deploymentBlock()),
    ]);
    if (firstBlock > latestBlock) throw new Error("Deployment block is ahead of the chain.");

    const logs = [];
    const chunkSize = 2_000n;
    for (let fromBlock = firstBlock; fromBlock <= latestBlock; fromBlock += chunkSize) {
      const upperBound = fromBlock + chunkSize - 1n;
      const toBlock = upperBound > latestBlock ? latestBlock : upperBound;
      const chunk = await client.getLogs({
        address: donationAddress,
        event: donationReceivedEvent,
        fromBlock,
        toBlock,
      });
      logs.push(...chunk);
    }

    const donations: RawDonation[] = [];
    let ethTotal = 0n;
    let usdcTotal = 0n;
    const donors = new Set<string>();

    for (const log of logs) {
      const { donor, asset, amount, reference } = log.args;
      if (
        !log.transactionHash ||
        log.blockNumber === null ||
        log.logIndex === null ||
        donor === undefined ||
        asset === undefined ||
        amount === undefined ||
        reference === undefined
      ) {
        continue;
      }

      donations.push({
        transactionHash: log.transactionHash,
        blockNumber: log.blockNumber,
        logIndex: log.logIndex,
        donor,
        asset,
        amount,
        reference,
      });
      donors.add(donor.toLowerCase());
      if (asset === zeroAddress) ethTotal += amount;
      if (asset.toLowerCase() === usdcAddress.toLowerCase()) usdcTotal += amount;
    }

    donations.sort((a, b) => {
      if (a.blockNumber === b.blockNumber) return b.logIndex - a.logIndex;
      return a.blockNumber > b.blockNumber ? -1 : 1;
    });

    const recent = donations.slice(0, 50);
    const timestamps = new Map<bigint, bigint>();
    await Promise.all(
      [...new Set(recent.map((row) => row.blockNumber))].map(async (blockNumber) => {
        const block = await client.getBlock({ blockNumber });
        timestamps.set(blockNumber, block.timestamp);
      }),
    );

    const rows = recent.map((row) => {
      const isEth = row.asset === zeroAddress;
      return {
        date: dateFormatter.format(new Date(Number(timestamps.get(row.blockNumber) ?? 0n) * 1000)),
        amount: tokenAmount(row.amount, isEth ? 18 : 6),
        asset: isEth ? ("ETH" as const) : ("USDC" as const),
        from: shortHash(row.donor),
        purpose: purposeFromReference(row.reference),
        hash: shortHash(row.transactionHash),
        transactionHash: row.transactionHash,
        logIndex: row.logIndex,
      };
    });

    return {
      status: "ready",
      rows,
      donationCount: donations.length,
      uniqueDonors: donors.size,
      totals: {
        ETH: tokenAmount(ethTotal, 18),
        USDC: tokenAmount(usdcTotal, 6),
      },
    };
  } catch {
    return {
      ...EMPTY_LEDGER,
      status: "error",
    };
  }
}
