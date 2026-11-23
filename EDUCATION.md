# Education — recovery UI, not a deposit product

> **Rung:** This repo is **HTML recovery documentation**. Live table reads and withdraws are marked **UNTESTED** in VERIFICATION-LOG.  
> **Honesty first.** NeftyBlocks-class contracts may still hold user balances after the product UI disappeared. The chain is the backup; the website is not.

## Learning outcomes

| Level | After this file |
| --- | --- |
| Beginner | Explain why recovery tooling is not an invitation to deposit |
| Intermediate | List the checks before signing a withdraw |
| Masterclass | Place this next to self-controlled contracts and the RAM estimate lab |

---

## Beginner — one scene

| Step | Behavior |
| --- | --- |
| Connect | Anchor Link — no keys in the page |
| Select | Drops / Blends / Packs targets |
| Read | `get_table_rows` for your scope (verify table name) |
| Withdraw | Builds a `withdraw`-style action — **verify ABI** |

Open `px-nefty-sweeper.html` locally. Prefer a host you control.

---

## Intermediate — before you sign

1. Confirm the contract account on a block explorer.  
2. Confirm **your** row and quantity match the UI.  
3. Confirm action name and quantity format against the live ABI.  
4. If the wallet rejects, **stop** — do not spam failed txs.  
5. Do **not** deposit new funds into these contracts.

### Attack → guidance

| Attack | Response |
| --- | --- |
| Phishing HTML host | Open from a source you control |
| Wrong table name | Read ABI / explorer |
| Treat recovery as endorsement | Explicitly discouraged |
| Private key in the page | Never |

---

## Masterclass

| Sibling | Distinction |
| --- | --- |
| [RAM estimate](https://github.com/pixel-journey/wax-ram-cleanup-garbage-collection-assistant) | Pure byte teaching sum |
| Pack opening education | UX patterns, not recovery |
| Self-deployed contracts | Prefer for new creator tooling |

ABI, table layout, and action names can differ by account. Community recovery targets in the HTML are **not** audited by this file.

---

## What this course will not teach

- That live withdraw is proven by unit tests (it is not)
- Legal or financial advice
- That Nefty is a maintained product
