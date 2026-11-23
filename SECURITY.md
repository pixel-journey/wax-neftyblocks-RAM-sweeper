# Security — Nefty recovery sweeper

## Closed in the page design

| Issue | Behavior |
| --- | --- |
| Keys | Not stored in the page; wallet signs |
| New deposits | Explicitly discouraged |
| Multi-contract | User selects; still must match explorer |

## Not closed

| Concern | Guidance |
| --- | --- |
| Live table schema | UNTESTED — read ABI |
| Action name `withdraw` | May differ; stop on wallet reject |
| RPC trust | User picks a node they trust |
| Phishing HTML host | Open from a source you control |

## Attack angles

1. Signing a withdraw against the wrong account because the UI label matched a dead brand.  
2. Treating the HTML as proof the vendor contract is safe for new funds.  
3. Spamming failed transactions after an ABI mismatch.  
4. Pasting a private key into the page.

## Honesty limits

Recovery documentation. Not an audit. Not a maintained Nefty product.

[docs.wax.io](https://docs.wax.io/)
