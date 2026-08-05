# AuditLine Treasury

Enterprise, Compliance and RWA bounty prototype for Stellar.

AuditLine is a policy-gated confidential treasury desk. It demonstrates a regulated payment workflow where operators can send confidential payments while a public observer only sees commitments, nullifiers and policy hashes.

Repository: https://github.com/leocagli/auditline-treasury

Demo video: [docs/demo.mp4](docs/demo.mp4)

Proof: [PROOF.md](PROOF.md)

## Stellar testnet transaction proof

This repo includes a **real Stellar testnet anchor transaction** for the bounty submission proof trail.

| Field | Value |
| --- | --- |
| Network | Stellar testnet |
| Purpose | Public anchor proving this demo submission has an associated on-chain transaction record |
| Transaction hash | `28620f8e7159b983bf70fc5e499b53f97da818922bb45cd7ed3b3ed534af8040` |
| Memo | `auditline-proof-1A` |
| Explorer | https://stellar.expert/explorer/testnet/tx/28620f8e7159b983bf70fc5e499b53f97da818922bb45cd7ed3b3ed534af8040 |
| Source | `GB4DOMJK324GPPZKAKVW2WZCS2B2DP35MVB6ZOTKS2G4FJNOA4VGIJLA` |
| Destination | `GBMH5NDZEJ6NQAR5ENUSNH2K7TCTC5NSYQ6EDXULSPD4P4BIC3PUFEGC` |
| Amount | `2.0000000 XLM` |

Scope note: this is a real Stellar testnet anchor transaction for proof-of-submission. It is **not** claimed as a Stellar Confidential Token or Stellar Private Payments confidential settlement transaction.

## Proof summary

| Proof artifact | Link / command | Status |
| --- | --- | --- |
| Stellar testnet anchor tx | `28620f8e7159b983bf70fc5e499b53f97da818922bb45cd7ed3b3ed534af8040` | Confirmed |
| Demo video | [docs/demo.mp4](docs/demo.mp4) | Ready |
| Console proof | `node scripts/proof-run.mjs` | Reproducible |
| Public observer hiding amount | `Public Ledger` tab | Ready |
| Scoped disclosure | `Auditor` tab | Ready |
| Stellar CT/SPP tx hash | Not claimed | Pending real integration |

## What is working now

- Enterprise treasury UI for private payroll, vendor settlement and RWA coupon flows.
- Allow-list / identity policy registry with recipient caps and KYC/KYB tiers.
- Confidential payment simulation using browser Web Crypto commitments and nullifiers.
- Public ledger view where amounts are replaced by `CONFIDENTIAL`.
- Scoped auditor disclosure for a single payment.
- RWA module map aligned with OpenZeppelin Stellar RWA / T-REX concepts.

## Transaction proof status

Current status: **demo proof plus real Stellar testnet anchor transaction; not on-chain CT/SPP settlement yet**.

The app currently models the confidential transaction surface with deterministic browser crypto so the product flow is judgeable without unstable RPC or preview SDK issues. The transaction hash above anchors the submission on Stellar testnet. No Stellar Confidential Token or Stellar Private Payments settlement transaction hash is claimed in this version.

The intended production replacement is:

- Stellar Confidential Tokens or Nethermind Stellar Private Payments for the private payment primitive.
- OpenZeppelin Stellar RWA modules for permissioned asset controls.
- A durable event indexer for replayable audit history.

## Demo path

Open `index.html` in a browser, or serve the workspace:

```bash
python -m http.server 4177 --bind 127.0.0.1
```

Then open:

```text
http://127.0.0.1:4177/auditline-treasury/
```

1. Add or choose an allow-listed recipient.
2. Create a confidential payment.
3. Open `Public Ledger` and confirm the amount is hidden.
4. Open `Auditor` and reveal one scoped disclosure.
5. Open `RWA` to show how the compliance module maps to an OpenZeppelin Stellar RWA/T-REX-style asset.

## How to judge this submission

1. Verify the Stellar testnet anchor tx in the explorer link above.
2. Watch [docs/demo.mp4](docs/demo.mp4); it is the dedicated video for this bounty only.
3. Run `node scripts/proof-run.mjs` and confirm the console prints the same anchor tx plus commitment/nullifier proof handles.
4. Open the app and follow the private treasury flow through `Public Ledger`, `Auditor`, and `RWA`.
5. Treat the CT/SPP settlement line as pending integration; the current proof is a product demo plus testnet anchor.

## Console proof for live recording

```bash
node scripts/proof-run.mjs
```

This prints a live proof-style trace with policy checks, commitment, nullifier, policy hash, disclosure scope and the Stellar testnet anchor tx. It is intentionally labeled as demo proof plus anchor proof, not CT/SPP confidential settlement.

## Bounty fit

- Private payroll / treasury
- B2B confidential settlement with identity policy
- RWA/permissioned token architecture path
- Scoped audit disclosure

## Demo script

1. Start in terminal: run `node scripts/proof-run.mjs` and show the public payload hides the amount.
2. Open the app and click `Run Payroll Batch`.
3. Switch to `Public Ledger`: show commitments/nullifiers and no plaintext amount.
4. Switch to `Auditor`: reveal one scoped disclosure.
5. Switch to `RWA`: show identity verifier, compliance contract, transfer controls, freeze/recovery and admin roles.

## Technical note

This is an event-ready browser demo with deterministic Web Crypto commitments. The intended production integration is Stellar Confidential Tokens or Nethermind Stellar Private Payments for the payment primitive, plus OpenZeppelin Stellar RWA modules for the permissioned asset path.

## References

- Stellar privacy: https://stellar.org/privacy
- Stellar Confidential Tokens developer preview: https://stellar.org/blog/developers/developer-preview-confidential-tokens-on-stellar
- Nethermind Stellar Private Payments: https://github.com/NethermindEth/stellar-private-payments
- OpenZeppelin Stellar RWA: https://docs.openzeppelin.com/stellar-contracts/tokens/rwa/rwa
