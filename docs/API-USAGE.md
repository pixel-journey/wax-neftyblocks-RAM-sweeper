# API usage (recovery)

The HTML tool remains the primary UX. Pure builders in `src/chain-requests.ts` document the same RPC shape without calling a host.

## Read balance row

```http
POST https://wax.greymass.com/v1/chain/get_table_rows
Content-Type: application/json

{
  "code": "neftyblocksd",
  "table": "balances",
  "scope": "neftyblocksd",
  "lower_bound": "YOURACCOUNT",
  "upper_bound": "YOURACCOUNT",
  "limit": 10,
  "json": true
}
```

Confirm **code / table / scope** on a block explorer. Scope is often the contract, not the actor.

## Withdraw action shape

```json
{
  "account": "neftyblocksd",
  "name": "withdraw",
  "authorization": [{ "actor": "YOURACCOUNT", "permission": "active" }],
  "data": { "owner": "YOURACCOUNT", "amount": "1.00000000 WAX" }
}
```

Verify the ABI before signing. Prefer a wallet you control (Anchor). Do not use these contracts for new deposits.

Default chain origins listed for education only — type your own RPC if a public host is down.
