# Base Sepolia donation demo

This guide configures the implemented wallet → contract → receipt → public-ledger path. It does not deploy anything automatically and never uses mainnet funds.

## 1. Honest status

- The contract, deployment scripts, wallet UI and direct event reader are implemented.
- Compilation, ABI smoke tests, TypeScript and the production build pass without warnings.
- A contract is deployed only after an operator supplies a testnet-only key, treasury and gas locally.
- Existing euro totals and six original ledger rows are sample content. Live event rows and totals are shown separately after configuration.

## 2. Prerequisites

- Node.js 22 and pnpm.
- An injected browser wallet such as MetaMask, with Base Sepolia enabled.
- A **testnet-only** deployer account with a small amount of Base Sepolia ETH for gas.
- A test treasury address that can receive plain ETH and ERC-20 USDC. For a class demo this can be a separate test EOA; it is not represented as a production multisig.
- Test USDC for the token flow. Base Sepolia ETH is also needed to pay donor gas.

Never use a mainnet key or real funds. Never send a private key or seed phrase in chat, screenshots, Git, or a `NEXT_PUBLIC_` variable.

## 3. Configure locally

Copy the safe template:

```powershell
Copy-Item .env.example .env.local
```

The default RPC is `https://sepolia.base.org`. A private RPC can be used instead, but its URL and credentials must remain local.

| Variable | Visibility | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_HEMS_DONATION_ADDRESS` | Browser | Deployed `HEMSDonation` address; empty means setup demo |
| `NEXT_PUBLIC_HEMS_TREASURY_ADDRESS` | Browser | Test treasury displayed to donors |
| `NEXT_PUBLIC_HEMS_USDC_ADDRESS` | Browser | Base Sepolia USDC; template contains the documented address |
| `NEXT_PUBLIC_HEMS_RPC_URL` | Browser | Public RPC used by wagmi receipt/read hooks |
| `HEMS_RPC_URL` | Server only | RPC used by the transparency event reader |
| `HEMS_DEPLOYMENT_BLOCK` | Server only | Exact contract deployment block; required for a complete scan |
| `BASE_SEPOLIA_RPC_URL` | Deployment only | RPC used by deployment/check scripts |
| `DEPLOYER_PRIVATE_KEY` | Deployment only | Testnet-only 32-byte key; never expose publicly |
| `HEMS_TREASURY_ADDRESS` | Deployment only | Immutable constructor argument |
| `HEMS_USDC_ADDRESS` | Deployment only | Immutable constructor argument |

`.env.local` is ignored by Git. Rebuild/restart Next.js after changing public environment values.

## 4. Compile, test and deploy

From the repository root:

```powershell
pnpm install
node tools/contracts/build.mjs
node tools/contracts/smoke-test.mjs
```

Fill the deployment-only values in `.env.local`, then intentionally deploy:

```powershell
node --env-file=.env.local tools/contracts/deploy-base-sepolia.mjs
```

The script first reads the RPC chain ID and refuses anything other than `84532`. Save its **contract address, transaction hash and deployment block**. It does not print the private key or RPC URL.

Run the read-only checker:

```powershell
node --env-file=.env.local tools/contracts/check-deployment.mjs 0x<deployed-contract-address>
```

The checker verifies runtime bytecode against the reproducible artifact and checks the immutable treasury and USDC values. It sends no transaction.

## 5. Connect the website

Set these values in `.env.local` using the deployment output:

```dotenv
NEXT_PUBLIC_HEMS_DONATION_ADDRESS=0x<deployed-contract-address>
NEXT_PUBLIC_HEMS_TREASURY_ADDRESS=0x<test-treasury-address>
HEMS_TREASURY_ADDRESS=0x<same-test-treasury-address>
HEMS_DEPLOYMENT_BLOCK=<deployment-block>
```

Keep the documented Base Sepolia USDC value unless an intentional test token is being used. Then run a fresh production build:

```powershell
pnpm typecheck
pnpm build
pnpm start
```

Open `http://localhost:3000/en/donate` (or the deployed preview URL). The treasury card must say **Base Sepolia · testnet**, not setup mode.

## 6. Real testnet acceptance checklist

### ETH

- [ ] Connect the browser wallet.
- [ ] While on another network, the send button is disabled and the site offers **Switch to Base Sepolia**.
- [ ] Review the exact amount and testnet warning, then confirm in the wallet.
- [ ] The UI waits for a successful receipt; cancelling or reverting does not show success.
- [ ] The completion page links to the exact hash on `https://sepolia.basescan.org/tx/...`.
- [ ] BaseScan shows a successful `donateETH` call and the treasury received the full ETH value.
- [ ] After the transparency refresh interval, the live ledger shows the event and links to that same hash.

### USDC

- [ ] Select USDC and connect on Base Sepolia.
- [ ] The first wallet transaction is `approve` for the exact donation amount, not unlimited spending.
- [ ] After approval confirms, the UI stops and requests a separate donation confirmation.
- [ ] The second transaction calls `donateUSDC`; BaseScan shows USDC transferred directly from donor to treasury.
- [ ] The completion page and live ledger link to the second (donation) transaction, not the approval hash.

The transparency route revalidates every 30 seconds. It scans in bounded block ranges from `HEMS_DEPLOYMENT_BLOCK`, displays the latest 50 events, and calculates counts/totals from all returned donation events. If the RPC fails or the deployment block is missing, it reports the live-ledger error instead of substituting samples.

## 7. Scripted real-chain browser acceptance

After deploying and funding the same local test account with at least **0.00232 ETH** (donation plus a small gas reserve) and **5 USDC**, `tools/verify-v6.mjs` can exercise the actual website without a browser extension. It uses the local testnet key through an EIP-1193 provider and the real Base Sepolia RPC. It does **not** start a mock RPC server or fabricate hashes, receipts, events or balances.

The script requires a fresh allowance below 5 USDC so it can verify the exact-approval → separate-donation sequence. Its preflight checks the chain ID, runtime bytecode against the local HEMSDonation artifact, deployed code at the claimed deployment transition, immutable addresses, balances and allowance before submitting anything. The Node-backed provider then serializes and allowlists exactly three transactions in order and rejects any other recipient, calldata, value, approval or extra transfer before broadcast; rejected requests are reported and block later sending, and a failed critical check stops later spending. It uses bounded receipt waits and block-pinned allowance reads, then verifies successful receipts, on-chain calldata including the one-off reference, `DonationReceived`, the exact canonical USDC `Transfer` from donor to treasury, both full BaseScan links, live transparency amounts and mobile overflow. ETH forwarding is established by the verified runtime bytecode and successful post-forward event; the script deliberately does not misrepresent a latest-block treasury balance delta as transaction-scoped proof.

The RPC must support historical `eth_getCode` at the deployment block and the previous block (an archive-capable endpoint for an old deployment). Otherwise preflight exits without sending. BaseScan hrefs are checked in the UI, while receipts and calldata are independently checked through the chain RPC; use the documented manual BaseScan step as an additional external explorer cross-check rather than treating a link's existence as explorer verification.

Start the configured production site on port `3202` in one terminal:

```powershell
pnpm build
pnpm exec next start -p 3202 -H 127.0.0.1
```

In a second terminal, intentionally authorize the three real testnet transactions (ETH donation, exact USDC approval and USDC donation):

```powershell
$env:BASE_URL='http://127.0.0.1:3202'
$env:HEMS_REAL_TESTNET_CONFIRM='YES'
node --env-file=.env.local tools/verify-v6.mjs
Remove-Item Env:HEMS_REAL_TESTNET_CONFIRM
```

Without `HEMS_REAL_TESTNET_CONFIRM=YES`, the script exits before any RPC or transaction. Public results are written to `_screenshots/verification-v6.json`; private keys and RPC URLs are not written to the report. A successful report contains real transaction hashes that can be independently opened on BaseScan. Until those hashes exist, this section is a procedure, not evidence of deployment.

## 8. Mock integration verification

`tools/verify-v5.mjs` uses a local mock wallet and JSON-RPC server on port `3411`. It sends **no real transaction** and requires a separate Next dev server on `127.0.0.1:3201` started with these test-only values:

```powershell
$env:NEXT_PUBLIC_HEMS_DONATION_ADDRESS='0x000000000000000000000000000000000000dEaD'
$env:NEXT_PUBLIC_HEMS_TREASURY_ADDRESS='0x000000000000000000000000000000000000bEEF'
$env:NEXT_PUBLIC_HEMS_USDC_ADDRESS='0x036CbD53842c5426634e7929541eC2318f3dCF7e'
$env:NEXT_PUBLIC_HEMS_RPC_URL='http://127.0.0.1:3411'
$env:HEMS_RPC_URL='http://127.0.0.1:3411'
$env:HEMS_DEPLOYMENT_BLOCK='1'
pnpm exec next dev -p 3201 -H 127.0.0.1
```

In another terminal:

```powershell
node tools/verify-v5.mjs
```

This checks wrong-network blocking, network switching, ETH receipt/hash links, exact USDC approval plus a second donation transaction, live event rendering, sample-data separation and 390px overflow. Mock success is not evidence of deployment.

## 9. Deliberate limits

- Testnet only and not audited. No mainnet deployment is authorized by this guide.
- No NFT receipt, automatic monthly debit, email backend, admin dashboard, database indexer, fiat valuation oracle, AML/KYC or expenditure indexing is included.
- The test treasury is not described as a verified multisig. Production governance and legal controls remain separate work.
- The contract is immutable and has no owner, withdrawal, pause, upgrade or rescue path. Verify every constructor argument before deployment.
