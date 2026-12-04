import {
  createPublicClient,
  createWalletClient,
  http,
} from "viem";
import { privateKeyToAccount } from "viem/accounts";
import { baseSepolia } from "viem/chains";
import { readArtifact } from "./lib/compiler.mjs";
import {
  BASE_SEPOLIA_CHAIN_ID,
  reportError,
  requireAddressEnv,
  requireEnv,
  requireRpcUrl,
} from "./lib/config.mjs";

async function deploy() {
  const rpcUrl = requireRpcUrl();
  const treasury = requireAddressEnv("HEMS_TREASURY_ADDRESS");
  const usdc = requireAddressEnv("HEMS_USDC_ADDRESS");
  const privateKey = requireEnv("DEPLOYER_PRIVATE_KEY");
  if (!/^0x[0-9a-fA-F]{64}$/.test(privateKey)) {
    throw new Error(
      "DEPLOYER_PRIVATE_KEY must be a 0x-prefixed, 32-byte hexadecimal key.",
    );
  }

  const artifact = await readArtifact();
  const account = privateKeyToAccount(privateKey);
  const publicClient = createPublicClient({
    chain: baseSepolia,
    transport: http(rpcUrl),
  });

  const chainId = await publicClient.getChainId();
  if (chainId !== BASE_SEPOLIA_CHAIN_ID) {
    throw new Error(
      `Connected chain ID ${chainId}; expected ${BASE_SEPOLIA_CHAIN_ID}. Refusing deployment.`,
    );
  }

  const walletClient = createWalletClient({
    account,
    chain: baseSepolia,
    transport: http(rpcUrl),
  });

  console.log(`Deploying ${artifact.contractName} on Base Sepolia (84532).`);
  console.log(`Deployer: ${account.address}`);
  console.log(`Treasury: ${treasury}`);
  console.log(`USDC: ${usdc}`);

  const hash = await walletClient.deployContract({
    abi: artifact.abi,
    bytecode: artifact.bytecode,
    args: [treasury, usdc],
  });
  console.log(`Deployment transaction: ${hash}`);

  const receipt = await publicClient.waitForTransactionReceipt({ hash });
  if (receipt.status !== "success" || !receipt.contractAddress) {
    throw new Error(`Deployment transaction ${hash} did not succeed.`);
  }

  console.log(`HEMSDonation deployed at: ${receipt.contractAddress}`);
  console.log(`Deployment block: ${receipt.blockNumber}`);
  console.log(
    `Read-only check: node --env-file=.env.local tools/contracts/check-deployment.mjs ${receipt.contractAddress}`,
  );
}

deploy().catch((error) => reportError("Deployment", error));
