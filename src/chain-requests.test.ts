import assert from "node:assert/strict";
import { test } from "node:test";
import {
  balanceTableRequest,
  buildWithdrawAction,
  CHAIN_ORIGINS,
} from "./chain-requests.ts";

test("builds get_table_rows for a recovery balance read", () => {
  const row = balanceTableRequest(CHAIN_ORIGINS[0], {
    code: "neftyblocksd",
    account: "alice",
  });
  assert.equal(row.ok, true);
  if (!row.ok) return;
  assert.equal(row.request.url, "https://wax.greymass.com/v1/chain/get_table_rows");
  const body = JSON.parse(row.request.body);
  assert.equal(body.code, "neftyblocksd");
  assert.equal(body.table, "balances");
  assert.equal(body.lower_bound, "alice");
  assert.equal(
    balanceTableRequest("https://wax.greymass.com/v1", {
      code: "neftyblocksd",
      account: "alice",
    }).ok,
    false
  );
});

test("builds an unsigned withdraw action", () => {
  const row = buildWithdrawAction({
    contract: "blend.nefty",
    owner: "alice",
    amount: "1.00000000 WAX",
  });
  assert.equal(row.ok, true);
  if (!row.ok) return;
  assert.equal(row.action.account, "blend.nefty");
  assert.equal(row.action.name, "withdraw");
  assert.equal(row.action.data.owner, "alice");
});
