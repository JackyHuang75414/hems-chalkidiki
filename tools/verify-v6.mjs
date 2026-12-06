import { chromium } from "playwright-core";
import { mkdirSync, writeFileSync } from "node:fs";
import {
  createPublicClient,
  createWalletClient,
  decodeFunctionData,
  formatEther,
  formatUnits,
  http,
  parseEventLogs,
  parseEther,
  parseUnits,
  padHex,
  stringToHex,
  zeroAddress,
} from "viem";
import { privateKeyToAccount } from "viem/accounts";
import { baseSepolia } from "viem/chains";
import { normalizeDeployedBytecode } from "./contracts/lib/bytecode.mjs";
import { readArtifact } from "./contracts/lib/compiler.mjs";

const BASE = process.env.BASE_URL ?? "http://127.0.0.1:3202";
const DONATION = process.env.NEXT_PUBLIC_HEMS_DONATION_ADDRESS;
const TREASURY = process.env.NEXT_PUBLIC_HEMS_TREASURY_ADDRESS;
const USDC = process.env.NEXT_PUBLIC_HEMS_USDC_ADDRESS;
const CANONICAL_USDC = "0x036CbD53842c5426634e7929541eC2318f3dCF7e";
const RPC = process.env.BASE_SEPOLIA_RPC_URL ?? process.env.HEMS_RPC_URL ?? "https://sepolia.base.org";
const ETH_AMOUNT = parseEther("0.00182");
const USDC_AMOUNT = parseUnits("5", 6);
const ONE_OFF_REFERENCE = padHex(stringToHex("HEMS_ONE_OFF"), { size: 32 });
const sent = [];
const rejectedTransactions = [];
const checks = [];
const failures = [];
const consoleErrors = [];
const providerMethods = new Set();
let publicClient;
let browser;
let donorAddress;

const donationAbi = [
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
  {
    type: "function",
    name: "treasury",
    stateMutability: "view",
    inputs: [],
    outputs: [{ type: "address" }],
  },
  {
    type: "function",
    name: "usdc",
    stateMutability: "view",
    inputs: [],
    outputs: [{ type: "address" }],
  },
  {
    type: "event",
    name: "DonationReceived",
    inputs: [
      { name: "donor", type: "address", indexed: true },
      { name: "asset", type: "address", indexed: true },
      { name: "amount", type: "uint256", indexed: false },
      { name: "reference", type: "bytes32", indexed: true },
    ],
    anonymous: false,
  },
];
const erc20Abi = [
  {
    type: "function",
    name: "balanceOf",
    stateMutability: "view",
    inputs: [{ name: "account", type: "address" }],
    outputs: [{ type: "uint256" }],
  },
  {
    type: "function",
    name: "allowance",
    stateMutability: "view",
    inputs: [
      { name: "owner", type: "address" },
      { name: "spender", type: "address" },
    ],
    outputs: [{ type: "uint256" }],
  },
  {
    type: "function",
    name: "approve",
    stateMutability: "nonpayable",
    inputs: [
      { name: "spender", type: "address" },
      { name: "amount", type: "uint256" },
    ],
    outputs: [{ type: "bool" }],
  },
  {
    type: "event",
    name: "Transfer",
    inputs: [
      { name: "from", type: "address", indexed: true },
      { name: "to", type: "address", indexed: true },
      { name: "value", type: "uint256", indexed: false },
    ],
    anonymous: false,
  },
];

function safeError(error) {
  let text = String(error instanceof Error ? error.message : error);
  for (const key of [process.env.DEPLOYER_PRIVATE_KEY, process.env.HEMS_TEST_TREASURY_PRIVATE_KEY]) {
    if (!key) continue;
    text = text.replaceAll(key, "[redacted-private-key]");
    if (key.startsWith("0x")) text = text.replaceAll(key.slice(2), "[redacted-private-key]");
  }
  for (const url of [RPC, process.env.HEMS_RPC_URL, process.env.NEXT_PUBLIC_HEMS_RPC_URL]) {
    if (url) text = text.replaceAll(url, "[redacted-rpc-url]");
  }
  return text.replace(/(https?:\/\/)[^\s/@]+:[^\s/@]+@/g, "$1[redacted-credentials]@");
}

function record(name, ok, detail = "") {
  checks.push({ name, ok, detail: safeError(detail) });
  if (!ok) failures.push(`${name}${detail ? `: ${safeError(detail)}` : ""}`);
}

function assertCheck(name, ok, detail = "") {
  record(name, ok, detail);
  if (!ok) throw new Error(`${name}${detail ? `: ${detail}` : ""}`);
}

function sameAddress(left, right) {
  return left?.toLowerCase() === right?.toLowerCase();
}

async function receipt(hash) {
  const result = await publicClient.waitForTransactionReceipt({
    hash,
    confirmations: 1,
    pollingInterval: 2_000,
    timeout: 120_000,
  });
  if (result.status !== "success") throw new Error(`Transaction ${hash} did not succeed.`);
  return result;
}

async function confirmedTransaction(hash) {
  let lastError;
  for (let attempt = 0; attempt < 30; attempt += 1) {
    try {
      return await publicClient.getTransaction({ hash });
    } catch (error) {
      lastError = error;
      await new Promise((resolve) => setTimeout(resolve, 2_000));
    }
  }
  throw lastError ?? new Error(`Transaction ${hash} is unavailable after confirmation.`);
}

function donationEvents(result) {
  return parseEventLogs({ abi: donationAbi, logs: result.logs, eventName: "DonationReceived" });
}

async function verifyDonation(hash, asset, amount, donor) {
  const result = await receipt(hash);
  const transaction = await confirmedTransaction(hash);
  const expectedFunction = asset === "ETH" ? "donateETH" : "donateUSDC";
  const decoded = decodeFunctionData({ abi: donationAbi, data: transaction.input });
  const events = donationEvents(result);
  const event = events.find((candidate) =>
    sameAddress(candidate.address, DONATION) &&
    sameAddress(candidate.args.donor, donor) &&
    sameAddress(candidate.args.asset, asset === "ETH" ? zeroAddress : USDC) &&
    candidate.args.amount === amount &&
    candidate.args.reference === ONE_OFF_REFERENCE
  );
  const valid = sameAddress(transaction.to, DONATION) &&
    decoded.functionName === expectedFunction &&
    decoded.args[decoded.args.length - 1] === ONE_OFF_REFERENCE &&
    (asset === "ETH"
      ? transaction.value === amount
      : transaction.value === 0n && decoded.args[0] === amount) &&
    Boolean(event);
  record(
    `${asset} receipt, calldata and DonationReceived event are valid`,
    valid,
    JSON.stringify({ hash, status: result.status, blockNumber: result.blockNumber.toString() }),
  );
  if (!valid) throw new Error(`Missing or invalid ${asset} donation calldata/event evidence.`);

  if (asset === "USDC") {
    const transfers = parseEventLogs({ abi: erc20Abi, logs: result.logs, eventName: "Transfer" });
    const transfer = transfers.find((candidate) =>
      sameAddress(candidate.address, USDC) &&
      sameAddress(candidate.args.from, donor) &&
      sameAddress(candidate.args.to, TREASURY) &&
      candidate.args.value === amount
    );
    record(
      "canonical USDC Transfer moves the exact amount from donor to treasury",
      Boolean(transfer),
      hash,
    );
    if (!transfer) throw new Error("Missing the exact donor-to-treasury USDC Transfer event.");
  }
  return { result, event };
}

async function main() {
  if (process.env.HEMS_REAL_TESTNET_CONFIRM !== "YES") {
    throw new Error("Read the real-testnet guide and set HEMS_REAL_TESTNET_CONFIRM=YES before running this transactional check.");
  }
  if (!DONATION || !TREASURY || !USDC || !process.env.DEPLOYER_PRIVATE_KEY || !process.env.HEMS_DEPLOYMENT_BLOCK) {
    throw new Error("Deployed donation, treasury, USDC, deployment block and local test key are required.");
  }

  if (!sameAddress(USDC, CANONICAL_USDC)) {
    throw new Error("The real-chain verifier requires canonical Base Sepolia USDC.");
  }
  if (!/^\d+$/.test(process.env.HEMS_DEPLOYMENT_BLOCK)) {
    throw new Error("HEMS_DEPLOYMENT_BLOCK must be the exact numeric deployment block.");
  }
  const firstBlock = BigInt(process.env.HEMS_DEPLOYMENT_BLOCK);
  const artifact = await readArtifact();
  const expectedCode = normalizeDeployedBytecode(artifact.deployedBytecode, artifact.immutableReferences);
  const account = privateKeyToAccount(process.env.DEPLOYER_PRIVATE_KEY);
  donorAddress = account.address;
  publicClient = createPublicClient({ chain: baseSepolia, transport: http(RPC) });
  const walletClient = createWalletClient({ account, chain: baseSepolia, transport: http(RPC) });
  const [chainId, latestBlock] = await Promise.all([
    publicClient.getChainId(),
    publicClient.getBlockNumber(),
  ]);
  if (chainId !== 84532) throw new Error(`Refusing chain ${chainId}; expected Base Sepolia 84532.`);
  if (firstBlock > latestBlock) throw new Error("The configured deployment block is ahead of the chain.");
  const [code, deploymentCode, previousCode, contractTreasury, contractUsdc, ethBalance, usdcBalance, currentAllowance] = await Promise.all([
    publicClient.getCode({ address: DONATION }),
    publicClient.getCode({ address: DONATION, blockNumber: firstBlock }),
    firstBlock > 0n
      ? publicClient.getCode({ address: DONATION, blockNumber: firstBlock - 1n })
      : Promise.resolve("0x"),
    publicClient.readContract({ address: DONATION, abi: donationAbi, functionName: "treasury" }),
    publicClient.readContract({ address: DONATION, abi: donationAbi, functionName: "usdc" }),
    publicClient.getBalance({ address: account.address }),
    publicClient.readContract({ address: USDC, abi: erc20Abi, functionName: "balanceOf", args: [account.address] }),
    publicClient.readContract({ address: USDC, abi: erc20Abi, functionName: "allowance", args: [account.address, DONATION] }),
  ]);
  if (!code || code === "0x") throw new Error("No donation contract code exists at the configured address.");
  if (!deploymentCode || deploymentCode === "0x" || (previousCode && previousCode !== "0x")) {
    throw new Error("HEMS_DEPLOYMENT_BLOCK does not match the contract deployment transition.");
  }
  if (
    normalizeDeployedBytecode(code, artifact.immutableReferences) !== expectedCode ||
    normalizeDeployedBytecode(deploymentCode, artifact.immutableReferences) !== expectedCode
  ) {
    throw new Error("Runtime bytecode does not match the local HEMSDonation artifact.");
  }
  if (!sameAddress(contractTreasury, TREASURY) || !sameAddress(contractUsdc, USDC)) {
    throw new Error("Configured treasury or USDC does not match the deployed immutable values.");
  }
  record("real Base Sepolia runtime bytecode, deployment block and immutable configuration are verified", true);
  record(
    "test donor has enough ETH for the donation and gas",
    ethBalance >= ETH_AMOUNT + parseEther("0.0005"),
    `${formatEther(ethBalance)} ETH available`,
  );
  record(
    "test donor has enough canonical USDC",
    usdcBalance >= USDC_AMOUNT,
    `${formatUnits(usdcBalance, 6)} USDC available`,
  );
  record(
    "USDC flow can demonstrate a fresh exact approval",
    currentAllowance < USDC_AMOUNT,
    `${formatUnits(currentAllowance, 6)} USDC currently allowed`,
  );
  if (
    ethBalance < ETH_AMOUNT + parseEther("0.0005") ||
    usdcBalance < USDC_AMOUNT ||
    currentAllowance >= USDC_AMOUNT
  ) {
    throw new Error("Preflight did not pass; no transaction was submitted.");
  }

  let connected = false;
  let activeChainId = "0x14a34";
  let transactionQueue = Promise.resolve();
  let transactionFailure = null;

  async function walletRequest({ method, params = [] }) {
    providerMethods.add(method);
    if (method === "eth_requestAccounts") {
      connected = true;
      return [account.address];
    }
    if (method === "eth_accounts") return connected ? [account.address] : [];
    if (method === "eth_chainId") return activeChainId;
    if (method === "wallet_requestPermissions" || method === "wallet_getPermissions") return [];
    if (method === "wallet_revokePermissions") {
      connected = false;
      return null;
    }
    if (method === "wallet_switchEthereumChain" || method === "wallet_addEthereumChain") {
      if (params[0]?.chainId?.toLowerCase() !== activeChainId) {
        throw new Error("Only Base Sepolia is supported by this real test provider.");
      }
      return null;
    }
    if (method === "personal_sign" || method === "eth_sign") {
      throw new Error("Arbitrary message signing is disabled for this transactional verifier.");
    }
    if (method === "eth_sendTransaction" || method === "wallet_sendTransaction") {
      const request = params[0];
      const execute = transactionQueue.then(async () => {
        try {
          if (transactionFailure) throw new Error("Transaction sending is blocked by an earlier rejected or failed request.");
          if (!connected || activeChainId !== "0x14a34") {
            throw new Error("Wallet is not connected to Base Sepolia.");
          }
          if (!request || typeof request.data !== "string") throw new Error("A contract transaction with calldata is required.");
          if (request.from && !sameAddress(request.from, account.address)) throw new Error("Unexpected transaction sender.");
          if (request.chainId && request.chainId.toLowerCase() !== activeChainId) throw new Error("Unexpected transaction chain.");
          const expectedKinds = ["donateETH", "approve", "donateUSDC"];
          const kind = expectedKinds[sent.length];
          if (!kind) throw new Error("The verifier already submitted its exact three-transaction allowance.");
          const value = request.value === undefined ? 0n : BigInt(request.value);
          let decoded;
          if (kind === "approve") {
            decoded = decodeFunctionData({ abi: erc20Abi, data: request.data });
            if (
              decoded.functionName !== "approve" ||
              !sameAddress(request.to, USDC) ||
              !sameAddress(decoded.args[0], DONATION) ||
              decoded.args[1] !== USDC_AMOUNT ||
              value !== 0n
            ) {
              throw new Error("Refusing a USDC approval outside the exact acceptance transaction.");
            }
          } else {
            decoded = decodeFunctionData({ abi: donationAbi, data: request.data });
            if (decoded.functionName !== kind || !sameAddress(request.to, DONATION)) {
              throw new Error(`Refusing a transaction outside the expected ${kind} step.`);
            }
            if (decoded.args[decoded.args.length - 1] !== ONE_OFF_REFERENCE) {
              throw new Error("Refusing a donation with an unexpected reference.");
            }
            if (kind === "donateETH" && value !== ETH_AMOUNT) {
              throw new Error("Refusing an ETH donation with an unexpected value.");
            }
            if (kind === "donateUSDC" && (decoded.args[0] !== USDC_AMOUNT || value !== 0n)) {
              throw new Error("Refusing a USDC donation with an unexpected amount or native value.");
            }
          }
          const hash = await walletClient.sendTransaction({
            account,
            chain: baseSepolia,
            to: request.to,
            data: request.data,
            value,
          });
          sent.push({ hash, kind, to: request.to, data: request.data, value: `0x${value.toString(16)}` });
          console.log(`REAL_TESTNET_TRANSACTION ${kind} ${hash}`);
          return hash;
        } catch (error) {
          transactionFailure ??= error;
          const reason = safeError(error);
          rejectedTransactions.push({
            reason,
            to: request?.to ?? null,
            value: request?.value ?? null,
            data: request?.data ?? null,
          });
          record("transaction request rejected or failed; later sending is blocked", false, reason);
          throw error;
        }
      });
      transactionQueue = execute.catch(() => {});
      return execute;
    }
    return publicClient.request({ method, params });
  }

  browser = await chromium.launch({
    executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    headless: true,
  });
  const context = await browser.newContext();
  await context.exposeFunction("__hemsRealWalletRequest", walletRequest);
  await context.addInitScript(() => {
    const listeners = new Map();
    const provider = {
      isMetaMask: true,
      isConnected: () => true,
      on(name, listener) {
        listeners.set(name, [...(listeners.get(name) ?? []), listener]);
      },
      removeListener(name, listener) {
        listeners.set(name, (listeners.get(name) ?? []).filter((item) => item !== listener));
      },
      request: ({ method, params = [] }) => window.__hemsRealWalletRequest({ method, params }),
    };
    Object.defineProperty(window, "ethereum", { value: provider, configurable: true });
  });

  const trackedPages = new WeakSet();
  const trackPage = (trackedPage) => {
    if (trackedPages.has(trackedPage)) return;
    trackedPages.add(trackedPage);
    trackedPage.setDefaultTimeout(90_000);
    trackedPage.setDefaultNavigationTimeout(90_000);
    trackedPage.on("pageerror", (error) => consoleErrors.push(safeError(error.message)));
    trackedPage.on("console", (message) => {
      if (message.type() === "error") consoleErrors.push(safeError(message.text()));
    });
  };
  context.on("page", trackPage);
  const page = await context.newPage();
  trackPage(page);

  async function reviewDonation(asset) {
    await page.goto(`${BASE}/en/donate?amount=5`, { waitUntil: "networkidle" });
    if (asset === "ETH") await page.getByRole("button", { name: /^ETH/ }).click();
    await page.locator('input[type="checkbox"][required]').check();
    await page.getByRole("button", { name: /Continue with €5/ }).click();
    await page.getByText("Step 2 of 2 — send", { exact: true }).waitFor();
    const connectButton = page.getByRole("button", { name: "Connect browser wallet" });
    if (await connectButton.count()) await connectButton.click();
    await page.getByRole("button", { name: "Disconnect", exact: true }).waitFor();
    assertCheck(`${asset} review connects the real test donor`, await page.getByText(account.address, { exact: true }).isVisible());
  }

  async function waitForLedgerRow(hash) {
    const ledgerPage = await context.newPage();
    for (let attempt = 0; attempt < 18; attempt += 1) {
      await ledgerPage.goto(`${BASE}/en/transparency`, { waitUntil: "networkidle" });
      const link = ledgerPage.locator(`tbody a[href$="/tx/${hash}"]`);
      if (await link.count()) return { ledgerPage, link };
      await ledgerPage.waitForTimeout(5_000);
    }
    await ledgerPage.close();
    throw new Error(`Live ledger did not display ${hash} within the refresh window.`);
  }

  await reviewDonation("ETH");
  await page.getByRole("button", { name: "Send test donation with wallet" }).click();
  await page.getByText("Test donation confirmed on-chain.", { exact: true }).waitFor();
  const ethSent = sent.find((item) => item.kind === "donateETH");
  if (!ethSent) throw new Error("The UI did not submit an ETH donation transaction.");
  const ethExplorer = await page.getByRole("link", { name: /View on BaseScan/ }).getAttribute("href");
  assertCheck(
    "ETH confirmation displays the full real hash and BaseScan URL",
    ethExplorer === `https://sepolia.basescan.org/tx/${ethSent.hash}` && await page.getByText(ethSent.hash, { exact: true }).isVisible(),
    ethExplorer ?? "",
  );
  await verifyDonation(ethSent.hash, "ETH", ETH_AMOUNT, account.address);
  await page.screenshot({ path: "_screenshots/v6-eth-confirmed.png", fullPage: true });

  const ethLedger = await waitForLedgerRow(ethSent.hash);
  const ethRowText = await ethLedger.link.locator("xpath=ancestor::tr").innerText();
  assertCheck(
    "live transparency page contains the real 0.00182 ETH event",
    /(?:^|\s)0\.00182\s+ETH(?:\s|$)/.test(ethRowText),
    ethRowText,
  );
  assertCheck(
    "sample rows remain separate from real events",
    await ethLedger.ledgerPage.getByText("Sample data — not on-chain", { exact: true }).isVisible(),
  );
  await ethLedger.ledgerPage.close();

  await reviewDonation("USDC");
  await page.getByRole("button", { name: "Approve USDC with wallet" }).click();
  await page.getByText("USDC spending approved. The donation requires a separate wallet confirmation.").waitFor();
  const approval = sent.find((item) => item.kind === "approve");
  if (!approval) throw new Error("The UI did not submit a USDC approval.");
  const approvalReceipt = await receipt(approval.hash);
  const approvalTransaction = await confirmedTransaction(approval.hash);
  const decodedApproval = decodeFunctionData({ abi: erc20Abi, data: approval.data });
  const decodedOnChainApproval = decodeFunctionData({ abi: erc20Abi, data: approvalTransaction.input });
  const approvedAllowance = await publicClient.readContract({
    address: USDC,
    abi: erc20Abi,
    functionName: "allowance",
    args: [account.address, DONATION],
    blockNumber: approvalReceipt.blockNumber,
  });
  assertCheck(
    "USDC approval is exact on-chain and stops before donation",
    sameAddress(approval.to, USDC) &&
      sameAddress(approvalTransaction.to, USDC) &&
      approvalTransaction.value === 0n &&
      BigInt(approval.value) === 0n &&
      approval.data.toLowerCase() === approvalTransaction.input.toLowerCase() &&
      decodedApproval.functionName === "approve" &&
      decodedOnChainApproval.functionName === "approve" &&
      sameAddress(decodedApproval.args[0], DONATION) &&
      sameAddress(decodedOnChainApproval.args[0], DONATION) &&
      decodedOnChainApproval.args[1] === USDC_AMOUNT &&
      decodedApproval.args[1] === USDC_AMOUNT &&
      approvedAllowance === USDC_AMOUNT &&
      approvalReceipt.status === "success" &&
      !sent.some((item) => item.kind === "donateUSDC"),
    approval.hash,
  );

  await page.getByRole("button", { name: "Send test donation with wallet" }).click();
  await page.getByText("Test donation confirmed on-chain.", { exact: true }).waitFor();
  const usdcSent = sent.find((item) => item.kind === "donateUSDC");
  if (!usdcSent) throw new Error("The UI did not submit the second USDC donation transaction.");
  const usdcVerification = await verifyDonation(usdcSent.hash, "USDC", USDC_AMOUNT, account.address);
  const usdcExplorer = await page.getByRole("link", { name: /View on BaseScan/ }).getAttribute("href");
  assertCheck(
    "USDC completion links to the donation hash rather than approval",
    await page.getByText(usdcSent.hash, { exact: true }).isVisible() &&
      usdcSent.hash !== approval.hash &&
      usdcExplorer === `https://sepolia.basescan.org/tx/${usdcSent.hash}`,
    usdcExplorer ?? "",
  );
  const remainingAllowance = await publicClient.readContract({
    address: USDC,
    abi: erc20Abi,
    functionName: "allowance",
    args: [account.address, DONATION],
    blockNumber: usdcVerification.result.blockNumber,
  });
  assertCheck("exact USDC allowance is consumed by the donation", remainingAllowance === 0n, formatUnits(remainingAllowance, 6));
  await page.screenshot({ path: "_screenshots/v6-usdc-confirmed.png", fullPage: true });

  const usdcLedger = await waitForLedgerRow(usdcSent.hash);
  const usdcRow = usdcLedger.link.locator("xpath=ancestor::tr");
  assertCheck(
    "live transparency page contains the real 5 USDC event",
    /(?:^|\s)5(?:\.00)?\s+USDC(?:\s|$)/.test(await usdcRow.innerText()),
    await usdcRow.innerText(),
  );
  const totalsText = await usdcLedger.ledgerPage
    .getByText("Test assets forwarded", { exact: true })
    .locator("xpath=..")
    .innerText();
  const donationStatsText = await usdcLedger.ledgerPage
    .getByText("On-chain test donations", { exact: true })
    .locator("xpath=..")
    .innerText();
  const displayedEthTotal = Number(totalsText.match(/([\d,]+(?:\.\d+)?)\s+ETH/)?.[1]?.replaceAll(",", ""));
  const displayedUsdcTotal = Number(totalsText.match(/([\d,]+(?:\.\d+)?)\s+USDC/)?.[1]?.replaceAll(",", ""));
  const displayedDonationCount = Number(donationStatsText.match(/(\d+)/)?.[1]);
  assertCheck(
    "live totals and donation count include the real test assets",
    displayedEthTotal >= 0.00182 && displayedUsdcTotal >= 5 && displayedDonationCount >= 2,
    `${donationStatsText} | ${totalsText}`,
  );
  await usdcLedger.ledgerPage.screenshot({ path: "_screenshots/v6-live-ledger.png", fullPage: true });
  await usdcLedger.ledgerPage.close();

  assertCheck(
    "exactly three allowlisted transactions were submitted",
    sent.length === 3 &&
      rejectedTransactions.length === 0 &&
      sent.map((item) => item.kind).join(",") === "donateETH,approve,donateUSDC" &&
      new Set(sent.map((item) => item.hash)).size === 3,
    sent.map((item) => `${item.kind}:${item.hash}`).join(" | "),
  );

  await page.setViewportSize({ width: 390, height: 844 });
  const dimensions = await page.evaluate(() => ({
    width: innerWidth,
    scrollWidth: document.documentElement.scrollWidth,
  }));
  record("390px real confirmation has no horizontal overflow", dimensions.scrollWidth <= dimensions.width, JSON.stringify(dimensions));
  record("no browser console errors during the real flow", consoleErrors.length === 0, consoleErrors.join(" | "));
}

try {
  await main();
} catch (error) {
  record("real Base Sepolia browser flow completed", false, safeError(error));
} finally {
  if (browser) await browser.close();
}

mkdirSync("_screenshots", { recursive: true });
const summary = {
  mode: "real-base-sepolia-rpc-and-transactions",
  chainId: 84532,
  executionConfirmed: process.env.HEMS_REAL_TESTNET_CONFIRM === "YES",
  realTransactionsSubmitted: sent.length > 0,
  checkCount: checks.length,
  failures,
  consoleErrors,
  providerMethods: [...providerMethods],
  donationAddress: DONATION ?? null,
  treasuryAddress: TREASURY ?? null,
  donorAddress: donorAddress ?? null,
  deploymentBlock: process.env.HEMS_DEPLOYMENT_BLOCK ?? null,
  expectedAmounts: { ETH: "0.00182", USDC: "5" },
  transactions: sent.map(({ hash, kind, to, value }) => ({ hash, kind, to, value })),
  rejectedTransactions,
  checks,
};
writeFileSync("_screenshots/verification-v6.json", `${JSON.stringify(summary, null, 2)}\n`);
console.log(JSON.stringify(summary, null, 2));
if (failures.length) process.exitCode = 1;
