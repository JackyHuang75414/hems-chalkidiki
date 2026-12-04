import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import {
  decodeFunctionData,
  encodeDeployData,
  encodeFunctionData,
} from "viem";
import { normalizeDeployedBytecode } from "./lib/bytecode.mjs";
import { reportError } from "./lib/config.mjs";
import {
  artifactPath,
  compileContract,
  jsonFile,
  standardJsonPath,
} from "./lib/compiler.mjs";

const { artifact, standardJson, diagnostics } = await compileContract();
assert.equal(
  diagnostics.filter(({ severity }) => severity === "error").length,
  0,
  "Solidity compilation must not have errors",
);
console.log("PASS compile with solc 0.8.39");

const [savedArtifact, savedStandardJson] = await Promise.all([
  readFile(artifactPath, "utf8"),
  readFile(standardJsonPath, "utf8"),
]);
assert.equal(savedArtifact, jsonFile(artifact), "Run build.mjs: artifact is stale");
assert.equal(
  savedStandardJson,
  jsonFile(standardJson),
  "Run build.mjs: standard JSON is stale",
);
console.log("PASS saved artifacts reproduce exactly");

const { abi } = artifact;
const item = (type, name) => abi.find((entry) => entry.type === type && entry.name === name);
const constructor = item("constructor", undefined);
assert.equal(constructor.stateMutability, "nonpayable");
assert.deepEqual(
  constructor.inputs.map(({ name, type }) => [name, type]),
  [
    ["treasuryAddress", "address"],
    ["usdcAddress", "address"],
  ],
);

const event = item("event", "DonationReceived");
assert.ok(event, "DonationReceived event is missing");
assert.equal(event.anonymous, false);
assert.deepEqual(
  event.inputs.map(({ name, type, indexed }) => [name, type, indexed]),
  [
    ["donor", "address", true],
    ["asset", "address", true],
    ["amount", "uint256", false],
    ["reference", "bytes32", true],
  ],
);

const donateEth = item("function", "donateETH");
assert.equal(donateEth.stateMutability, "payable");
assert.deepEqual(
  donateEth.inputs.map(({ name, type }) => [name, type]),
  [["reference", "bytes32"]],
);
assert.deepEqual(donateEth.outputs, []);

const donateUsdc = item("function", "donateUSDC");
assert.equal(donateUsdc.stateMutability, "nonpayable");
assert.deepEqual(
  donateUsdc.inputs.map(({ name, type }) => [name, type]),
  [
    ["amount", "uint256"],
    ["reference", "bytes32"],
  ],
);
assert.deepEqual(donateUsdc.outputs, []);

assert.deepEqual(
  abi.filter(({ type }) => type === "function").map(({ name }) => name).sort(),
  ["donateETH", "donateUSDC", "treasury", "usdc"],
  "ABI must expose only donation functions and immutable getters",
);
assert.equal(item("receive", undefined).stateMutability, "payable");
assert.equal(item("fallback", undefined).stateMutability, "payable");
console.log("PASS ABI signatures and minimal external surface");

assert.match(artifact.bytecode, /^0x[0-9a-f]+$/);
assert.match(artifact.deployedBytecode, /^0x[0-9a-f]+$/);
assert.ok(artifact.bytecode.length > artifact.deployedBytecode.length);
assert.ok(Object.keys(artifact.immutableReferences).length >= 2);

const treasury = "0x0000000000000000000000000000000000000001";
const usdc = "0x0000000000000000000000000000000000000002";
const reference = `0x${"11".repeat(32)}`;
const deploymentData = encodeDeployData({
  abi,
  bytecode: artifact.bytecode,
  args: [treasury, usdc],
});
assert.ok(deploymentData.startsWith(artifact.bytecode));
assert.ok(deploymentData.length > artifact.bytecode.length);

const ethCall = encodeFunctionData({
  abi,
  functionName: "donateETH",
  args: [reference],
});
assert.equal(ethCall.slice(0, 10), `0x${artifact.methodIdentifiers["donateETH(bytes32)"]}`);
assert.equal((ethCall.length - 2) / 2, 36);

const usdcCall = encodeFunctionData({
  abi,
  functionName: "donateUSDC",
  args: [123456n, reference],
});
assert.equal(
  usdcCall.slice(0, 10),
  `0x${artifact.methodIdentifiers["donateUSDC(uint256,bytes32)"]}`,
);
const decoded = decodeFunctionData({ abi, data: usdcCall });
assert.equal(decoded.functionName, "donateUSDC");
assert.deepEqual(decoded.args, [123456n, reference]);
console.log("PASS viem constructor and calldata encoding");

assert.equal(
  normalizeDeployedBytecode("0x001122334455", { 1: [{ start: 1, length: 2 }] }),
  "0x000000334455",
);
assert.equal(
  normalizeDeployedBytecode(
    artifact.deployedBytecode,
    artifact.immutableReferences,
  ).length,
  artifact.deployedBytecode.length,
);
console.log("PASS immutable-aware runtime bytecode normalization");

const originalConsoleError = console.error;
const originalExitCode = process.exitCode;
const originalPrivateKey = process.env.DEPLOYER_PRIVATE_KEY;
const originalRpcUrl = process.env.BASE_SEPOLIA_RPC_URL;
let errorOutput = "";
try {
  const dummyKey = `0x${"ab".repeat(32)}`;
  const dummyRpc = "https://user:rpc-secret@example.invalid/api-key";
  process.env.DEPLOYER_PRIVATE_KEY = dummyKey;
  process.env.BASE_SEPOLIA_RPC_URL = dummyRpc;
  console.error = (message) => {
    errorOutput += String(message);
  };

  reportError(
    "Redaction test",
    new Error(`${dummyKey} ${dummyKey.slice(2).toUpperCase()} ${dummyRpc}`),
  );
  assert.ok(!errorOutput.includes(dummyKey));
  assert.ok(!errorOutput.toLowerCase().includes(dummyKey.slice(2)));
  assert.ok(!errorOutput.includes("rpc-secret"));

  process.env.DEPLOYER_PRIVATE_KEY = "0x[";
  reportError("Redaction test", new Error("Malformed key: 0x["));
  assert.ok(errorOutput.includes("Malformed key: [redacted]"));
} finally {
  console.error = originalConsoleError;
  process.exitCode = originalExitCode;
  if (originalPrivateKey === undefined) delete process.env.DEPLOYER_PRIVATE_KEY;
  else process.env.DEPLOYER_PRIVATE_KEY = originalPrivateKey;
  if (originalRpcUrl === undefined) delete process.env.BASE_SEPOLIA_RPC_URL;
  else process.env.BASE_SEPOLIA_RPC_URL = originalRpcUrl;
}
console.log("PASS deployment error redaction");

console.log("All contract compile/ABI smoke tests passed.");
