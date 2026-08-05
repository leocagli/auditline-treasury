# AuditLine Treasury Proof

## Proof status

| Item | Status |
| --- | --- |
| Repository | https://github.com/leocagli/auditline-treasury |
| Demo video | [docs/demo.mp4](docs/demo.mp4) |
| Reproducible console proof | `node scripts/proof-run.mjs` |
| Browser demo | `index.html` |
| On-chain CT/SPP tx hash | Not claimed yet |

This repository currently provides **demo proof**, not a live Stellar Confidential Token or Stellar Private Payments transaction hash.

## What the proof demonstrates

- Recipient policy is evaluated before confidential payment creation.
- The public observer payload contains a commitment, nullifier and policy hash.
- The plaintext amount is replaced by `CONFIDENTIAL` in the public view.
- A scoped auditor disclosure can reveal one payment without exposing the whole treasury book.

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

status: DEMO_PROOF_OK
note: no Stellar CT/SPP transaction is claimed in this build yet.
```

## Submission honesty

The current build is an original, event-ready product prototype. It uses Web Crypto / SHA-256 handles to model commitments, nullifiers and disclosure records. A later production branch should replace the simulated privacy engine with Stellar Confidential Tokens or Nethermind Stellar Private Payments.
