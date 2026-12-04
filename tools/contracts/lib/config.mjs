import { getAddress, isAddress, zeroAddress } from "viem";

export const BASE_SEPOLIA_CHAIN_ID = 84532;

export function requireEnv(name) {
  const value = process.env[name]?.trim();
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}.`);
  }
  return value;
}

export function requireRpcUrl() {
  const value = requireEnv("BASE_SEPOLIA_RPC_URL");
  let url;
  try {
    url = new URL(value);
  } catch {
    throw new Error("BASE_SEPOLIA_RPC_URL must be a valid HTTP(S) URL.");
  }
  if (url.protocol !== "https:" && url.protocol !== "http:") {
    throw new Error("BASE_SEPOLIA_RPC_URL must be a valid HTTP(S) URL.");
  }
  return value;
}

export function requireAddressEnv(name) {
  const value = requireEnv(name);
  if (!isAddress(value, { strict: false })) {
    throw new Error(`${name} must be a valid EVM address.`);
  }
  const address = getAddress(value);
  if (address === zeroAddress) {
    throw new Error(`${name} must not be the zero address.`);
  }
  return address;
}

function redact(value, secret) {
  return secret ? value.split(secret).join("[redacted]") : value;
}

export function reportError(action, error) {
  const original =
    (typeof error?.shortMessage === "string" && error.shortMessage) ||
    (error instanceof Error && error.message) ||
    "Unknown error";
  let message = String(original);

  const privateKey = process.env.DEPLOYER_PRIVATE_KEY?.trim();
  message = redact(message, privateKey);
  message = redact(message, process.env.BASE_SEPOLIA_RPC_URL?.trim());
  const hexadecimalKey = privateKey?.replace(/^0x/, "");
  if (hexadecimalKey && /^[0-9a-fA-F]{64}$/.test(hexadecimalKey)) {
    message = message
      .replace(new RegExp(`0x${hexadecimalKey}`, "gi"), "[redacted]")
      .replace(new RegExp(hexadecimalKey, "gi"), "[redacted]");
  }

  // RPC URLs can contain credentials or API keys and may be normalized by the
  // HTTP client, so redact every URL rather than relying only on exact matching.
  message = message.replace(/https?:\/\/[^\s"']+/gi, "[redacted URL]");

  console.error(`${action} failed: ${message}`);
  process.exitCode = 1;
}
