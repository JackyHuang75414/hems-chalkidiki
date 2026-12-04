import { padHex, stringToHex, type Hex } from "viem";

export const donationReceivedEvent = {
  type: "event",
  name: "DonationReceived",
  inputs: [
    { name: "donor", type: "address", indexed: true },
    { name: "asset", type: "address", indexed: true },
    { name: "amount", type: "uint256", indexed: false },
    { name: "reference", type: "bytes32", indexed: true },
  ],
  anonymous: false,
} as const;

export const donationAbi = [
  {
    type: "function",
    name: "donateETH",
    stateMutability: "payable",
    inputs: [{ name: "reference", type: "bytes32" }],
    outputs: [],
  },
  {
    type: "function",
    name: "donateUSDC",
    stateMutability: "nonpayable",
    inputs: [
      { name: "amount", type: "uint256" },
      { name: "reference", type: "bytes32" },
    ],
    outputs: [],
  },
  donationReceivedEvent,
] as const;

export const erc20AllowanceAbi = [
  {
    type: "function",
    name: "allowance",
    stateMutability: "view",
    inputs: [
      { name: "owner", type: "address" },
      { name: "spender", type: "address" },
    ],
    outputs: [{ name: "", type: "uint256" }],
  },
  {
    type: "function",
    name: "approve",
    stateMutability: "nonpayable",
    inputs: [
      { name: "spender", type: "address" },
      { name: "amount", type: "uint256" },
    ],
    outputs: [{ name: "", type: "bool" }],
  },
] as const;

export function donationReference(monthly: boolean): Hex {
  return padHex(stringToHex(monthly ? "HEMS_MONTHLY" : "HEMS_ONE_OFF"), {
    size: 32,
  });
}
