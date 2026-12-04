/// Mask immutable values so compiler output can be compared with deployed code.
export function normalizeDeployedBytecode(bytecode, immutableReferences) {
  if (typeof bytecode !== "string" || !/^0x(?:[0-9a-fA-F]{2})*$/.test(bytecode)) {
    throw new Error("Invalid EVM bytecode.");
  }

  let normalized = bytecode.toLowerCase();
  const references = Object.values(immutableReferences ?? {}).flat();

  for (const reference of references) {
    const { start, length } = reference ?? {};
    if (!Number.isInteger(start) || !Number.isInteger(length) || start < 0 || length < 0) {
      throw new Error("Invalid immutable reference in compiler artifact.");
    }

    const characterStart = 2 + start * 2;
    const characterEnd = characterStart + length * 2;
    if (characterEnd > normalized.length) {
      throw new Error("Immutable reference lies outside the runtime bytecode.");
    }

    normalized = `${normalized.slice(0, characterStart)}${"0".repeat(
      length * 2,
    )}${normalized.slice(characterEnd)}`;
  }

  return normalized;
}
