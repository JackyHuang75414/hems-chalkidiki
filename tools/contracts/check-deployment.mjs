import {
  createPublicClient,
  getAddress,
  http,
  isAddress,
  zeroAddress,
} from "viem";
import { baseSepolia } from "viem/chains";
import { normalizeDeployedBytecode } from "./lib/bytecode.mjs";
import { readArtifact } from "./lib/compiler.mjs";
import {
  BASE_SEPOLIA_CHAIN_ID,
  reportError,
  requireAddressEnv,
  requireRpcUrl,
} from "./lib/config.mjs";

async function checkDeployment() {
  if (process.argv.length !== 3) {
    throw new Error(
      "Usage: node tools/contracts/check-deployment.mjs <deployed-contract-address>",
    );
  }

  const deploymentArgument = process.argv[2];
  if (!isAddress(deploymentArgument, { strict: false })) {
    throw new Error("The deployed contract address is invalid.");
  }
  const deploymentAddress = getAddress(deploymentArgument);
  if (deploymentAddress === zeroAddress) {
    throw new Error("The deployed contract address must not be zero.");
  }

  const rpcUrl = requireRpcUrl();
  const expectedTreasury = requireAddressEnv("HEMS_TREASURY_ADDRESS");
  const expectedUsdc = requireAddressEnv("HEMS_USDC_ADDRESS");
  const artifact = await readArtifact();
  const publicClient = createPublicClient({
    chain: baseSepolia,
    transport: http(rpcUrl),
  });

  const chainId = await publicClient.getChainId();
  if (chainId !== BASE_SEPOLIA_CHAIN_ID) {
    throw new Error(
      `Connected chain ID ${chainId}; expected ${BASE_SEPOLIA_CHAIN_ID}. Refusing verification.`,
    );
  }

  const [runtimeBytecode, onChainTreasury, onChainUsdc] = await Promise.all([
    publicClient.getCode({ address: deploymentAddress }),
    publicClient.readContract({
      address: deploymentAddress,
      abi: artifact.abi,
      functionName: "treasury",
    }),
    publicClient.readContract({
      address: deploymentAddress,
      abi: artifact.abi,
      functionName: "usdc",
    }),
  ]);

  if (!runtimeBytecode || runtimeBytecode === "0x") {
    throw new Error(`No contract code exists at ${deploymentAddress}.`);
  }

  const expectedCode = normalizeDeployedBytecode(
    artifact.deployedBytecode,
    artifact.immutableReferences,
  );
  const actualCode = normalizeDeployedBytecode(
    runtimeBytecode,
    artifact.immutableReferences,
  );
  if (actualCode !== expectedCode) {
    throw new Error(
      "Runtime bytecode does not match the local compiler artifact (immutable values excluded).",
    );
  }

  if (getAddress(onChainTreasury) !== expectedTreasury) {
    throw new Error("On-chain treasury does not match HEMS_TREASURY_ADDRESS.");
  }
  if (getAddress(onChainUsdc) !== expectedUsdc) {
    throw new Error("On-chain USDC does not match HEMS_USDC_ADDRESS.");
  }

  console.log(`Verified HEMSDonation at: ${deploymentAddress}`);
  console.log(`Chain ID: ${chainId}`);
  console.log(`Treasury: ${onChainTreasury}`);
  console.log(`USDC: ${onChainUsdc}`);
  console.log("Runtime bytecode matches the local artifact.");
}

checkDeployment().catch((error) => reportError("Deployment check", error));
