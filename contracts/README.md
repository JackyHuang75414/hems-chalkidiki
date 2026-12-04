# HEMSDonation — Base Sepolia

`HEMSDonation` forwards donations directly to an immutable treasury. It has no owner, withdrawal, pause, upgrade, token recovery, or arbitrary-call function. ETH donations use `address(0)` as the event asset; USDC donations use the immutable USDC address.

## Prerequisites

Use the repository's existing Node.js dependencies: `solc@0.8.39` and `viem@2.58.8`. No Foundry installation, additional package, network deployment, or `.env` file is needed for compilation and smoke tests.

## Build and test

From the repository root:

```sh
node tools/contracts/build.mjs
node tools/contracts/smoke-test.mjs
```

The build uses the exact `0.8.39` compiler, the Cancun EVM target, and 200 optimizer runs. It writes:

- `contracts/artifacts/HEMSDonation.json`: ABI, deployment/runtime bytecode, method identifiers, immutable references, and compiler settings.
- `contracts/artifacts/HEMSDonation.standard.json`: the standard JSON compiler input, including the full source, for reproducibility and explorer source verification.

The smoke test recompiles the source, checks byte-for-byte artifact reproducibility, validates the ABI and minimal function surface, exercises constructor/calldata encoding with viem, and tests immutable-aware runtime bytecode comparison and deployment error redaction. It performs no RPC calls and sends no transactions.

Solidity reserves the keyword `reference`. The source therefore uses `ref` internally; the build normalizes only the public ABI input names back to `reference`. Function selectors, event topics, bytecode, and the standard JSON source are unaffected.

## Deploy (intentional manual action only)

The deployment script reads **only** these environment variables:

| Variable | Purpose |
| --- | --- |
| `BASE_SEPOLIA_RPC_URL` | HTTP(S) RPC endpoint |
| `DEPLOYER_PRIVATE_KEY` | 0x-prefixed, 32-byte deployer key |
| `HEMS_TREASURY_ADDRESS` | Nonzero final treasury address |
| `HEMS_USDC_ADDRESS` | Nonzero canonical Base Sepolia USDC address |

Example shell setup with placeholders (replace them only in your local shell; never commit credentials):

```sh
export BASE_SEPOLIA_RPC_URL="https://your-base-sepolia-rpc-endpoint"
export DEPLOYER_PRIVATE_KEY="0x<64-hex-character-testnet-key>"
export HEMS_TREASURY_ADDRESS="0x<treasury-address>"
export HEMS_USDC_ADDRESS="0x<base-sepolia-usdc-address>"

node tools/contracts/build.mjs
node tools/contracts/smoke-test.mjs
node tools/contracts/deploy-base-sepolia.mjs
```

The script queries the RPC chain ID and refuses to deploy unless it is exactly **84532**. It prints the deployer/treasury/token addresses, transaction hash, and resulting contract address, but does not print the private key or RPC URL. Errors redact URLs and key-like material. Use a testnet-only account with enough Base Sepolia ETH for gas. The script neither loads nor writes `.env`.

## Read-only deployed-contract check

Set `BASE_SEPOLIA_RPC_URL`, `HEMS_TREASURY_ADDRESS`, and `HEMS_USDC_ADDRESS`, then pass the deployed address as an argument. `DEPLOYER_PRIVATE_KEY` is not required.

```sh
node tools/contracts/check-deployment.mjs 0x<deployed-contract-address>
```

The checker also refuses any chain other than 84532. It uses only read methods (`eth_chainId`, `eth_getCode`, and `eth_call`) to verify:

1. contract code exists;
2. runtime bytecode matches the local artifact after masking immutable values; and
3. `treasury()` and `usdc()` equal the expected addresses.

It does not send or sign a transaction.

## Donation integration

- **ETH:** call `donateETH(bytes32 reference)` with a nonzero `msg.value`. The full value is forwarded to the treasury before `DonationReceived` is emitted.
- **USDC:** the donor first approves the donation contract for at least the intended amount, then calls `donateUSDC(uint256 amount, bytes32 reference)`. Prefer an exact allowance. The contract calls `transferFrom(donor, treasury, amount)` directly.
- A failed/false ERC-20 call reverts. A missing boolean return is accepted only from an address with contract code, for compatibility with return-less ERC-20 implementations.
- Plain native transfers and unknown calldata revert. Always use the donation functions so accepted donations emit `DonationReceived`.
- References are public, indexed, immutable chain data. Use a random or non-identifying off-chain correlation ID; never put names, email addresses, or other personal data on-chain.

## Security and operational limitations

- **Testnet only; not audited.** Obtain an independent security review and legal/compliance approval before considering mainnet use.
- Confirm the treasury and canonical token addresses before deployment. Both are immutable; correcting them requires a new deployment and updating every integration.
- The treasury must accept plain ETH calls. If its receive/fallback reverts or runs out of gas, `donateETH` reverts and no donation event persists.
- USDC donations depend on the donor's allowance, balance, and the token's behavior. The checker cannot prove that an address is canonical USDC or that the treasury is controlled by the intended organization.
- There is no rescue mechanism. Tokens sent directly to this contract outside `donateUSDC` can be permanently stuck; forcibly sent ETH cannot be withdrawn. Donations already forwarded to the treasury are outside this contract's control.
- The fixed-token call prevents arbitrary user-supplied external calls, but a malicious treasury or token can still execute its own code. No contract logic can make an untrusted token or treasury honest.
- Events provide an audit trail, not fiat valuation, donor identity verification, receipts, AML/KYC, sanctions screening, tax treatment, or proof of expenditure. Those controls remain off-chain requirements.
- Blockchain transactions are irreversible and public. Test the full approve/donate/verify flow on Base Sepolia and independently review the final artifact and addresses before any real deployment.
