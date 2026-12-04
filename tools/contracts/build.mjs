import { mkdir, writeFile } from "node:fs/promises";
import {
  artifactDirectory,
  artifactPath,
  compileContract,
  jsonFile,
  standardJsonPath,
} from "./lib/compiler.mjs";

try {
  const { artifact, standardJson, diagnostics } = await compileContract();
  const warnings = diagnostics.filter(({ severity }) => severity === "warning");

  await mkdir(artifactDirectory, { recursive: true });
  await Promise.all([
    writeFile(artifactPath, jsonFile(artifact), "utf8"),
    writeFile(standardJsonPath, jsonFile(standardJson), "utf8"),
  ]);

  for (const warning of warnings) {
    console.warn(warning.formattedMessage);
  }
  if (warnings.length > 0) {
    throw new Error(`Compilation produced ${warnings.length} warning(s).`);
  }

  console.log(`Compiled ${artifact.contractName} with ${artifact.compiler.version}.`);
  console.log(`Artifact: ${artifactPath}`);
  console.log(`Standard JSON input: ${standardJsonPath}`);
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
}
