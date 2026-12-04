import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import solc from "solc";

export const SOLC_VERSION = "0.8.39";
export const CONTRACT_NAME = "HEMSDonation";
export const SOURCE_NAME = "contracts/HEMSDonation.sol";

const libraryDirectory = path.dirname(fileURLToPath(import.meta.url));
export const repositoryRoot = path.resolve(libraryDirectory, "../../..");
export const sourcePath = path.join(repositoryRoot, SOURCE_NAME);
export const artifactDirectory = path.join(repositoryRoot, "contracts", "artifacts");
export const artifactPath = path.join(artifactDirectory, "HEMSDonation.json");
export const standardJsonPath = path.join(
  artifactDirectory,
  "HEMSDonation.standard.json",
);

export function jsonFile(value) {
  return `${JSON.stringify(value, null, 2)}\n`;
}

export function createStandardJson(source) {
  return {
    language: "Solidity",
    sources: {
      [SOURCE_NAME]: { content: source },
    },
    settings: {
      optimizer: { enabled: true, runs: 200 },
      evmVersion: "cancun",
      metadata: { bytecodeHash: "ipfs" },
      outputSelection: {
        "*": {
          "*": [
            "abi",
            "evm.bytecode.object",
            "evm.deployedBytecode.object",
            "evm.deployedBytecode.immutableReferences",
            "evm.methodIdentifiers",
          ],
        },
      },
    },
  };
}

function publicAbi(abi) {
  // Solidity reserves the word "reference". The source uses "ref", while the
  // public ABI retains the integration-facing name. This does not affect
  // selectors, event topics, bytecode, or the standard JSON verification input.
  return abi.map((entry) => {
    const isReferenceEntry =
      (entry.type === "function" &&
        (entry.name === "donateETH" || entry.name === "donateUSDC")) ||
      (entry.type === "event" && entry.name === "DonationReceived");
    if (!isReferenceEntry) return entry;

    return {
      ...entry,
      inputs: entry.inputs.map((input) =>
        input.name === "ref" ? { ...input, name: "reference" } : input,
      ),
    };
  });
}

export async function compileContract() {
  const compilerVersion = solc.version();
  if (
    compilerVersion !== SOLC_VERSION &&
    !compilerVersion.startsWith(`${SOLC_VERSION}+`)
  ) {
    throw new Error(
      `solc ${SOLC_VERSION} is required; resolved ${compilerVersion}.`,
    );
  }

  const source = await readFile(sourcePath, "utf8");
  const standardJson = createStandardJson(source);
  const output = JSON.parse(solc.compile(JSON.stringify(standardJson)));
  const diagnostics = output.errors ?? [];
  const errors = diagnostics.filter(({ severity }) => severity === "error");

  if (errors.length > 0) {
    throw new Error(
      `Solidity compilation failed:\n${errors
        .map(({ formattedMessage }) => formattedMessage)
        .join("\n")}`,
    );
  }

  const compiled = output.contracts?.[SOURCE_NAME]?.[CONTRACT_NAME];
  if (!compiled) {
    throw new Error("Compiler output does not contain HEMSDonation.");
  }

  const artifact = {
    contractName: CONTRACT_NAME,
    sourceName: SOURCE_NAME,
    compiler: {
      version: compilerVersion,
      settings: standardJson.settings,
    },
    abi: publicAbi(compiled.abi),
    bytecode: `0x${compiled.evm.bytecode.object}`,
    deployedBytecode: `0x${compiled.evm.deployedBytecode.object}`,
    immutableReferences: compiled.evm.deployedBytecode.immutableReferences,
    methodIdentifiers: compiled.evm.methodIdentifiers,
  };

  return { artifact, standardJson, diagnostics };
}

export async function readArtifact() {
  return JSON.parse(await readFile(artifactPath, "utf8"));
}
