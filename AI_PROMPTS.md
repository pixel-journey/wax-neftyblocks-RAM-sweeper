# AI handoff — NeftyBlocks RAM sweeper

## Non-negotiables

1. Trust is **recovery-documentation**. Do **not** recommend new deposits into Nefty-class contracts.
2. Community targets in the HTML (`neftyblocksd`, `blend.nefty`, `neftyblocksp`) must be **re-verified on an explorer** (ABI, table, row) before any sign.
3. Default table `balances` and action `withdraw` are guesses until the ABI matches. Wallet reject → stop; do not spam txs.
4. Live table reads and withdraws are **UNTESTED** in this repo (see VERIFICATION-LOG).
5. No private keys in the page. Anchor (or SessionKit) signs outside the page.
6. Prefer self-controlled contracts for new value. Pack open path is [drops lab](https://github.com/pixel-journey/wax-drops-and-pack-opening-experience) — Atomic claim shape, not Nefty `claim`.

## Prompt seeds

- "List the verify-on-explorer steps before signing withdraw."
- "Why is this recovery-only, not recommended-for-new-value?"
- "Refuse mixing Nefty claim field names with atomicpacksx::claimunboxed."

## Do not

- Endorse new deposits into dark vendor UIs.
- Invent a tested live withdraw this tree does not have.
- Store keys in localStorage.
