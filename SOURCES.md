# Sources

| Source | Use |
| --- | --- |
| [docs.wax.io](https://docs.wax.io/) | Explorer / account verification |
| [WharfKit](https://wharfkit.com/) | Prefer SessionKit over raw Anchor Link for a later host |
| [wharfkit/skill](https://github.com/wharfkit/skill) | Session patterns |
| [drops / packs](https://github.com/pixel-journey/wax-drops-and-pack-opening-experience) | Atomic unbox vs Nefty claim field names |
| Catalog `ECOSYSTEM-RESILIENCE.md` | Frontend abandonment patterns (private catalog) |

```bash
git clone https://github.com/wharfkit/skill.git ~/.claude/skills/wharfkit
```

## Product facts

- Single HTML recovery page. No build step.
- Targets are community recovery accounts — **verify ABI** before signing.
- Live reads and withdraws are **UNTESTED**.
- Recovery only. Not a recommendation for new deposits.

## Portability

`get_table_rows` + withdraw-style actions are Antelope-shaped. Account names and table layouts are contract-local. Nefty accounts are WAX-shaped observations, not a portable standard.

## Suggested topics

`antelope` `education` `pixel-journey` `wax` `nft`
