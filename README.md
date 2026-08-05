# AuditLine Treasury

Enterprise, Compliance and RWA bounty prototype for Stellar.

AuditLine is a policy-gated confidential treasury desk. It demonstrates a regulated payment workflow where operators can send confidential payments while a public observer only sees commitments, nullifiers and policy hashes.

## Demo path

Open `index.html` in a browser.

1. Add or choose an allow-listed recipient.
2. Create a confidential payment.
3. Open `Public Ledger` and confirm the amount is hidden.
4. Open `Auditor` and reveal one scoped disclosure.
5. Open `RWA` to show how the compliance module maps to an OpenZeppelin Stellar RWA/T-REX-style asset.

## Bounty fit

- Private payroll / treasury
- B2B confidential settlement with identity policy
- RWA/permissioned token architecture path
- Scoped audit disclosure

## Technical note

This is an event-ready browser demo with deterministic Web Crypto commitments. The intended production integration is Stellar Confidential Tokens or Nethermind Stellar Private Payments for the payment primitive, plus OpenZeppelin Stellar RWA modules for the permissioned asset path.
