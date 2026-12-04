import { defineChain } from "viem";
import { chainConfig } from "viem/op-stack";

// Mirrors viem's Base Sepolia definition without importing its all-chains entrypoint.
// The all-chains entrypoint also pulls unrelated Tempo code into the Next.js build.
const sourceId = 11_155_111;

export const baseSepolia = defineChain({
  ...chainConfig,
  id: 84_532,
  network: "base-sepolia",
  name: "Base Sepolia",
  blockTime: 200,
  nativeCurrency: { name: "Sepolia Ether", symbol: "ETH", decimals: 18 },
  rpcUrls: {
    default: { http: ["https://sepolia.base.org"] },
  },
  blockExplorers: {
    default: {
      name: "Basescan",
      url: "https://sepolia.basescan.org",
      apiUrl: "https://api-sepolia.basescan.org/api",
    },
  },
  contracts: {
    ...chainConfig.contracts,
    disputeGameFactory: {
      [sourceId]: { address: "0xd6E6dBf4F7EA0ac412fD8b65ED297e64BB7a06E1" },
    },
    l2OutputOracle: {
      [sourceId]: { address: "0x84457ca9D0163FbC4bbfe4Dfbb20ba46e48DF254" },
    },
    portal: {
      [sourceId]: {
        address: "0x49f53e41452c74589e85ca1677426ba426459e85",
        blockCreated: 4_446_677,
      },
    },
    l1StandardBridge: {
      [sourceId]: {
        address: "0xfd0Bf71F60660E2f608ed56e1659C450eB113120",
        blockCreated: 4_446_677,
      },
    },
    multicall3: {
      address: "0xca11bde05977b3631167028862be2a173976ca11",
      blockCreated: 1_059_647,
    },
  },
  testnet: true,
  sourceId,
});
