import { chromium } from "playwright-core";
import { createServer } from "node:http";
import { mkdirSync, writeFileSync } from "node:fs";
import {
  encodeAbiParameters,
  encodeEventTopics,
  toFunctionSelector,
  toHex,
  zeroAddress,
} from "viem";

const BASE = process.env.BASE_URL ?? "http://127.0.0.1:3201";
const RPC_PORT = 3411;
const RPC = `http://127.0.0.1:${RPC_PORT}`;
const ACCOUNT = "0x1000000000000000000000000000000000000001";
const DONATION = "0x000000000000000000000000000000000000dEaD";
const USDC = "0x036CbD53842c5426634e7929541eC2318f3dCF7e";
const BASE_CHAIN_ID = "0x14a34";
const ETH_SELECTOR = toFunctionSelector("donateETH(bytes32)");
const USDC_SELECTOR = toFunctionSelector("donateUSDC(uint256,bytes32)");
const APPROVE_SELECTOR = toFunctionSelector("approve(address,uint256)");
const eventAbi = {
  type: "event",
  name: "DonationReceived",
  inputs: [
    { name: "donor", type: "address", indexed: true },
    { name: "asset", type: "address", indexed: true },
    { name: "amount", type: "uint256", indexed: false },
    { name: "reference", type: "bytes32", indexed: true },
  ],
  anonymous: false,
};

const sent = [];
const donations = [];
const receipts = new Map();
const unsupportedMethods = new Set();
let allowance = 0n;

const logsBloom = `0x${"0".repeat(512)}`;
const block = (number = 100n) => ({
  baseFeePerGas: toHex(1_000_000_000),
  difficulty: "0x0",
  extraData: "0x",
  gasLimit: toHex(30_000_000),
  gasUsed: "0x0",
  hash: toHex(number, { size: 32 }),
  logsBloom,
  miner: zeroAddress,
  mixHash: toHex(0, { size: 32 }),
  nonce: "0x0000000000000000",
  number: toHex(number),
  parentHash: toHex(number - 1n, { size: 32 }),
  receiptsRoot: toHex(0, { size: 32 }),
  sha3Uncles: toHex(0, { size: 32 }),
  size: toHex(1_000),
  stateRoot: toHex(0, { size: 32 }),
  timestamp: toHex(1_767_225_600),
  totalDifficulty: "0x0",
  transactions: [],
  transactionsRoot: toHex(0, { size: 32 }),
  uncles: [],
});

function receipt(hash, tx) {
  return {
    blockHash: toHex(100, { size: 32 }),
    blockNumber: "0x64",
    contractAddress: null,
    cumulativeGasUsed: "0x186a0",
    effectiveGasPrice: "0x3b9aca00",
    from: tx.from,
    gasUsed: "0x186a0",
    logs: [],
    logsBloom,
    status: "0x1",
    to: tx.to,
    transactionHash: hash,
    transactionIndex: "0x0",
    type: "0x2",
  };
}

function donationLog(donation, logIndex) {
  return {
    address: DONATION,
    blockHash: toHex(100, { size: 32 }),
    blockNumber: "0x64",
    data: encodeAbiParameters([{ type: "uint256" }], [donation.amount]),
    logIndex: toHex(logIndex),
    removed: false,
    topics: encodeEventTopics({
      abi: [eventAbi],
      eventName: "DonationReceived",
      args: {
        donor: donation.donor,
        asset: donation.asset,
        reference: donation.reference,
      },
    }),
    transactionHash: donation.hash,
    transactionIndex: "0x0",
  };
}

function sendTransaction(tx) {
  const data = tx.data ?? tx.input ?? "0x";
  const selector = data.slice(0, 10);
  const hash = toHex(sent.length + 1, { size: 32 });
  let kind = "unknown";

  if (selector === APPROVE_SELECTOR && tx.to?.toLowerCase() === USDC.toLowerCase()) {
    kind = "approve";
    allowance = BigInt(`0x${data.slice(-64)}`);
  } else if (selector === ETH_SELECTOR && tx.to?.toLowerCase() === DONATION.toLowerCase()) {
    kind = "donateETH";
    donations.push({
      hash,
      donor: tx.from,
      asset: zeroAddress,
      amount: BigInt(tx.value ?? 0),
      reference: `0x${data.slice(-64)}`,
    });
  } else if (selector === USDC_SELECTOR && tx.to?.toLowerCase() === DONATION.toLowerCase()) {
    kind = "donateUSDC";
    const amount = BigInt(`0x${data.slice(10, 74)}`);
    if (allowance < amount) throw new Error("USDC donation attempted without sufficient allowance");
    allowance -= amount;
    donations.push({
      hash,
      donor: tx.from,
      asset: USDC,
      amount,
      reference: `0x${data.slice(74, 138)}`,
    });
  } else {
    throw new Error(`Unexpected transaction: to=${tx.to}, selector=${selector}`);
  }

  sent.push({ hash, kind, to: tx.to, data, value: tx.value ?? "0x0" });
  receipts.set(hash, receipt(hash, tx));
  return hash;
}

async function rpc(method, params = []) {
  switch (method) {
    case "mock_sendTransaction":
      return sendTransaction(params[0]);
    case "wallet_requestPermissions":
      return [];
    case "eth_chainId":
      return BASE_CHAIN_ID;
    case "net_version":
      return "84532";
    case "eth_accounts":
      return [ACCOUNT];
    case "eth_blockNumber":
      return "0x64";
    case "eth_getBlockByNumber":
    case "eth_getBlockByHash":
      return block();
    case "eth_getTransactionReceipt":
      return receipts.get(params[0]) ?? null;
    case "eth_call":
      return toHex(allowance, { size: 32 });
    case "eth_getLogs":
      return donations.map(donationLog);
    case "eth_estimateGas":
      return "0x186a0";
    case "eth_gasPrice":
    case "eth_maxPriorityFeePerGas":
      return "0x3b9aca00";
    case "eth_getTransactionCount":
      return "0x0";
    case "eth_getBalance":
      return toHex(10n ** 18n);
    case "eth_getCode":
      return "0x6000";
    case "eth_feeHistory":
      return {
        oldestBlock: "0x64",
        baseFeePerGas: ["0x3b9aca00", "0x3b9aca00"],
        gasUsedRatio: [0.5],
        reward: [["0x3b9aca00"]],
      };
    default:
      unsupportedMethods.add(method);
      return null;
  }
}

const server = createServer((request, response) => {
  response.setHeader("Access-Control-Allow-Origin", "*");
  response.setHeader("Access-Control-Allow-Headers", "content-type");
  response.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  if (request.method === "OPTIONS") {
    response.writeHead(204).end();
    return;
  }
  let body = "";
  request.on("data", (chunk) => (body += chunk));
  request.on("end", async () => {
    try {
      const payload = JSON.parse(body);
      const result = await rpc(payload.method, payload.params);
      response.writeHead(200, { "content-type": "application/json" });
      response.end(JSON.stringify({ jsonrpc: "2.0", id: payload.id, result }));
    } catch (error) {
      response.writeHead(200, { "content-type": "application/json" });
      response.end(JSON.stringify({
        jsonrpc: "2.0",
        id: 1,
        error: { code: -32000, message: error instanceof Error ? error.message : String(error) },
      }));
    }
  });
});
await new Promise((resolve) => server.listen(RPC_PORT, "127.0.0.1", resolve));

const checks = [];
const failures = [];
const consoleErrors = [];
const record = (name, ok, detail = "") => {
  checks.push({ name, ok, detail });
  if (!ok) failures.push(`${name}${detail ? `: ${detail}` : ""}`);
};

const browser = await chromium.launch({
  executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
});
try {
  const context = await browser.newContext();
  const page = await context.newPage();
  page.setDefaultTimeout(60_000);
  page.setDefaultNavigationTimeout(60_000);
  page.on("pageerror", (error) => consoleErrors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") consoleErrors.push(message.text());
  });
  await page.addInitScript(
    ({ account, rpcUrl, baseChainId }) => {
      let chainId = "0x1";
      let accounts = localStorage.getItem("__hemsMockConnected") === "1" ? [account] : [];
      const listeners = new Map();
      const emit = (name, value) => {
        for (const listener of listeners.get(name) ?? []) listener(value);
      };
      const requestRpc = async (method, params = []) => {
        const response = await fetch(rpcUrl, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ jsonrpc: "2.0", id: Date.now(), method, params }),
        });
        const payload = await response.json();
        if (payload.error) {
          const error = new Error(payload.error.message);
          error.code = payload.error.code;
          throw error;
        }
        return payload.result;
      };
      const provider = {
        isMetaMask: true,
        on(name, listener) {
          listeners.set(name, [...(listeners.get(name) ?? []), listener]);
        },
        removeListener(name, listener) {
          listeners.set(name, (listeners.get(name) ?? []).filter((item) => item !== listener));
        },
        async request({ method, params = [] }) {
          if (method === "eth_requestAccounts") {
            accounts = [account];
            localStorage.setItem("__hemsMockConnected", "1");
            emit("accountsChanged", accounts);
            return accounts;
          }
          if (method === "eth_accounts") return accounts;
          if (method === "eth_chainId") return chainId;
          if (method === "wallet_switchEthereumChain") {
            if (params[0].chainId.toLowerCase() !== baseChainId) {
              const error = new Error("Unsupported chain");
              error.code = 4902;
              throw error;
            }
            chainId = baseChainId;
            emit("chainChanged", chainId);
            return null;
          }
          if (method === "eth_sendTransaction" || method === "wallet_sendTransaction") {
            if (!accounts.length) {
              const error = new Error("Wallet is not connected");
              error.code = 4100;
              throw error;
            }
            if (chainId !== baseChainId) {
              const error = new Error("Wrong chain");
              error.code = 4900;
              throw error;
            }
            return requestRpc("mock_sendTransaction", [{ ...params[0], from: account }]);
          }
          return requestRpc(method, params);
        },
      };
      Object.defineProperty(window, "ethereum", { value: provider, configurable: true });
    },
    { account: ACCOUNT, rpcUrl: RPC, baseChainId: BASE_CHAIN_ID },
  );

  async function reviewDefaultDonation(asset) {
    await page.goto(`${BASE}/en/donate`, { waitUntil: "networkidle" });
    if (asset === "ETH") await page.getByRole("button", { name: /^ETH/ }).click();
    await page.locator('input[type="checkbox"][required]').check();
    const continueButton = page.getByRole("button", { name: /Continue with/ });
    const reviewKicker = page.getByText("Step 2 of 2 — send", { exact: true });
    await continueButton.click();
    await reviewKicker.waitFor({ timeout: 5_000 }).catch(async () => {
      await continueButton.click();
      await reviewKicker.waitFor();
    });
    const connectButton = page.getByRole("button", { name: "Connect browser wallet" });
    if (await connectButton.count()) await connectButton.click();
    const wrongNetwork = page.getByText("Wrong network. Switch to Base Sepolia before continuing.");
    await wrongNetwork.waitFor({ timeout: 5_000 }).catch(() => {});
    if (await wrongNetwork.count()) {
      const sendBeforeSwitch = page.getByRole("button", { name: /Send test donation|Approve USDC/ });
      record(`${asset} cannot send on the wrong network`, await sendBeforeSwitch.isDisabled());
      await page.getByRole("button", { name: "Switch to Base Sepolia" }).click();
      await wrongNetwork.waitFor({ state: "detached" });
    }
  }

  await reviewDefaultDonation("ETH");
  await page.getByRole("button", { name: "Send test donation with wallet" }).click();
  await page.getByText("Test donation confirmed on-chain.", { exact: true }).waitFor();
  const ethHash = sent[0]?.hash;
  const ethExplorer = await page.getByRole("link", { name: /View on BaseScan/ }).getAttribute("href");
  record(
    "ETH receipt links to the real submitted hash",
    sent[0]?.kind === "donateETH" && ethExplorer === `https://sepolia.basescan.org/tx/${ethHash}`,
    String(ethExplorer),
  );

  await page.getByRole("link", { name: "View the public ledger" }).click();
  await page.locator(`tbody a[href$="/tx/${ethHash}"]`).waitFor();
  record("live ledger contains the confirmed ETH event", true);
  record(
    "sample rows are visibly separate from live events",
    await page.getByText("Sample data — not on-chain", { exact: true }).isVisible(),
  );

  await reviewDefaultDonation("USDC");
  await page.getByRole("button", { name: "Approve USDC with wallet" }).click();
  await page.getByText("USDC spending approved. The donation requires a separate wallet confirmation.").waitFor();
  record(
    "USDC stops after exact approval and waits for a second confirmation",
    sent.length === 2 && sent[1]?.kind === "approve" && sent[1]?.data.endsWith("0000000000000000000000000000000000000000000000000000000005f5e100"),
    JSON.stringify(sent.map(({ kind }) => kind)),
  );
  await page.getByRole("button", { name: "Send test donation with wallet" }).click();
  await page.getByText("Test donation confirmed on-chain.", { exact: true }).waitFor();
  record(
    "USDC donation is sent only after approval",
    sent.length === 3 && sent[2]?.kind === "donateUSDC",
    JSON.stringify(sent.map(({ kind }) => kind)),
  );
  const usdcHash = sent[2]?.hash;
  record(
    "confirmation displays the full transaction hash",
    Boolean(usdcHash) && await page.getByText(usdcHash, { exact: true }).isVisible(),
  );

  const usdcLedgerPage = await context.newPage();
  await usdcLedgerPage.goto(`${BASE}/en/transparency`, { waitUntil: "networkidle" });
  const usdcLedgerLink = usdcLedgerPage.locator(`tbody a[href$="/tx/${usdcHash}"]`);
  await usdcLedgerLink.waitFor();
  const usdcLedgerRow = usdcLedgerLink.locator("xpath=ancestor::tr");
  record(
    "live ledger preserves an integer 100 USDC amount",
    /100(?:\.00)?\s+USDC/.test(await usdcLedgerRow.innerText()),
    await usdcLedgerRow.innerText(),
  );
  await usdcLedgerPage.close();

  await page.setViewportSize({ width: 390, height: 844 });
  const dimensions = await page.evaluate(() => ({
    width: innerWidth,
    scrollWidth: document.documentElement.scrollWidth,
  }));
  record("390px confirmed donation has no overflow", dimensions.scrollWidth <= dimensions.width, JSON.stringify(dimensions));
  await page.screenshot({ path: "_screenshots/v5-donate-confirmed.png", fullPage: true });
  record("no unsupported RPC methods", unsupportedMethods.size === 0, [...unsupportedMethods].join(", "));
  record("no browser console errors", consoleErrors.length === 0, consoleErrors.join(" | "));
} catch (error) {
  record("wallet integration flow completed", false, error instanceof Error ? error.message : String(error));
} finally {
  await browser.close();
  await new Promise((resolve) => server.close(resolve));
}

mkdirSync("_screenshots", { recursive: true });
const summary = {
  checkCount: checks.length,
  failures,
  consoleErrors,
  unsupportedMethods: [...unsupportedMethods],
  transactions: sent.map(({ hash, kind }) => ({ hash, kind })),
  checks,
};
writeFileSync("_screenshots/verification-v5.json", JSON.stringify(summary, null, 2));
console.log(JSON.stringify(summary, null, 2));
if (failures.length) process.exitCode = 1;
