# AuditLine Treasury Proof

## Proof status

| Item | Status |
| --- | --- |
| Repository | https://github.com/leocagli/auditline-treasury |
| Demo video | [docs/demo.mp4](docs/demo.mp4) |
| Reproducible console proof | `node scripts/proof-run.mjs` |
| Browser demo | `index.html` |
| Stellar testnet anchor tx | `28620f8e7159b983bf70fc5e499b53f97da818922bb45cd7ed3b3ed534af8040` |
| On-chain CT/SPP tx hash | Not claimed yet |

This repository provides **demo proof plus a real Stellar testnet anchor transaction**. It does not claim a live Stellar Confidential Token or Stellar Private Payments confidential settlement transaction hash.

## Verification checklist

| Check | Expected result |
| --- | --- |
| Open explorer link | Transaction hash resolves on Stellar testnet |
| Confirm memo | Memo is `auditline-proof-1A` |
| Run console proof | Output ends with `status: DEMO_PROOF_OK` |
| Open `Public Ledger` | Plaintext payment amount is not shown |
| Open `Auditor` | One selected payment can be disclosed without revealing unrelated rows |
| Review source | Privacy handles are generated with Web Crypto / SHA-256 in the browser demo |

## Stellar testnet anchor transaction

| Field | Value |
| --- | --- |
| Network | Stellar testnet |
| Purpose | Public transaction anchor for this bounty submission |
| Transaction hash | `28620f8e7159b983bf70fc5e499b53f97da818922bb45cd7ed3b3ed534af8040` |
| Memo | `auditline-proof-1A` |
| Explorer | https://stellar.expert/explorer/testnet/tx/28620f8e7159b983bf70fc5e499b53f97da818922bb45cd7ed3b3ed534af8040 |
| Source | `GB4DOMJK324GPPZKAKVW2WZCS2B2DP35MVB6ZOTKS2G4FJNOA4VGIJLA` |
| Destination | `GBMH5NDZEJ6NQAR5ENUSNH2K7TCTC5NSYQ6EDXULSPD4P4BIC3PUFEGC` |
| Amount | `2.0000000 XLM` |

Scope: this transaction proves an on-chain Stellar testnet record tied to the demo submission. It is not a confidential CT/SPP payment settlement.

## What the proof demonstrates

- Recipient policy is evaluated before confidential payment creation.
- The public observer payload contains a commitment, nullifier and policy hash.
- The plaintext amount is replaced by `CONFIDENTIAL` in the public view.
- A scoped auditor disclosure can reveal one payment without exposing the whole treasury book.

## Evidence boundaries

This proof is intentionally split into two parts:

- **On-chain evidence:** the Stellar testnet anchor transaction above proves a public transaction record associated with this submission.
- **Product evidence:** the browser app and console script prove the bounty workflow, privacy surface and disclosure model.

The current build does not provide a live CT/SPP settlement hash. That line is explicitly marked as not claimed so judges can evaluate the prototype without confusing the anchor transaction with confidential settlement.

## Reproduce

```bash
node scripts/proof-run.mjs
```

Example output:

```text
AuditLine Treasury - live proof run
====================================
recipient:   Payroll Cohort A
purpose:     payroll

policy checks
  allow_list: PASS
  kyc_tier:   employee_verified
  cap_check:  PASS (1850 <= 2500)

public observer payload
  commitment:  <sha256 commitment>
  nullifier:   <sha256 nullifier>
  policy_hash: 518050bdc5cf2aa70fd89a5e5af117cc8abf9769f3b7fbf9181beae8b3f3d581
  amount:      CONFIDENTIAL

scoped auditor disclosure
  reveals:    recipient, purpose, amount, memo
  scope:      single_payment

stellar testnet anchor proof
  anchor_tx:  28620f8e7159b983bf70fc5e499b53f97da818922bb45cd7ed3b3ed534af8040
  memo:       auditline-proof-1A
  explorer:   https://stellar.expert/explorer/testnet/tx/28620f8e7159b983bf70fc5e499b53f97da818922bb45cd7ed3b3ed534af8040
  scope:      proof-of-submission anchor, not CT/SPP settlement

status: DEMO_PROOF_OK
anchor_tx: 28620f8e7159b983bf70fc5e499b53f97da818922bb45cd7ed3b3ed534af8040
note: anchor tx exists on Stellar testnet; no Stellar CT/SPP confidential settlement tx is claimed in this build yet.
```

## Submission honesty

The current build is an original, event-ready product prototype. It uses Web Crypto / SHA-256 handles to model commitments, nullifiers and disclosure records. A later production branch should replace the simulated privacy engine with Stellar Confidential Tokens or Nethermind Stellar Private Payments.
