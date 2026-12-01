/**
 * Unsent chain RPC builders for recovery reads.
 * Does not call a host. Does not sign.
 */

export const CHAIN_ORIGINS = [
  "https://wax.greymass.com",
  "https://wax.eosrio.io",
  "https://wax.eosphere.io",
] as const;

const NAME = /^(?!.*\.\.)(?!\.)(?!.*\.$)[a-z1-5.]{1,12}$/;

export function parseHttpsOrigin(
  input: string
): { ok: true; origin: string } | { ok: false; reason: string } {
  let url: URL;
  try {
    url = new URL(input.trim());
  } catch {
    return { ok: false, reason: "origin must be an https URL" };
  }
  if (url.protocol !== "https:") return { ok: false, reason: "origin must be https" };
  if (url.username || url.password) return { ok: false, reason: "origin must not include a password" };
  if (url.pathname !== "/" && url.pathname !== "") return { ok: false, reason: "origin must not include a path" };
  if (url.search || url.hash) return { ok: false, reason: "origin must not include a query" };
  return { ok: true, origin: url.origin };
}

export type UnsentPost = {
  method: "POST";
  url: string;
  headers: { Accept: string; "Content-Type": string };
  body: string;
};

/** get_table_rows body for a named account scope row (common recovery pattern). */
export function balanceTableRequest(
  origin: string,
  opts: {
    code: string;
    table?: string;
    scope?: string;
    account: string;
    limit?: number;
  }
): { ok: true; request: UnsentPost } | { ok: false; reason: string } {
  const parsed = parseHttpsOrigin(origin);
  if (!parsed.ok) return parsed;
  const code = opts.code.trim().toLowerCase();
  const account = opts.account.trim().toLowerCase();
  const table = (opts.table ?? "balances").trim().toLowerCase();
  const scope = (opts.scope ?? code).trim().toLowerCase();
  if (!NAME.test(code)) return { ok: false, reason: "code must be an Antelope name" };
  if (!NAME.test(account)) return { ok: false, reason: "account must be an Antelope name" };
  if (!NAME.test(table)) return { ok: false, reason: "table must be an Antelope name" };
  if (!NAME.test(scope)) return { ok: false, reason: "scope must be an Antelope name" };
  const limit = opts.limit ?? 10;
  if (!Number.isInteger(limit) || limit < 1 || limit > 100) {
    return { ok: false, reason: "limit must be an integer from 1 to 100" };
  }
  const body = {
    code,
    table,
    scope,
    lower_bound: account,
    upper_bound: account,
    limit,
    json: true,
  };
  return {
    ok: true,
    request: {
      method: "POST",
      url: `${parsed.origin}/v1/chain/get_table_rows`,
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    },
  };
}

/** Unsigned withdraw action shape — verify ABI before signing. */
export function buildWithdrawAction(opts: {
  contract: string;
  owner: string;
  amount: string;
  actionName?: string;
}):
  | {
      ok: true;
      action: {
        account: string;
        name: string;
        authorization: { actor: string; permission: string }[];
        data: { owner: string; amount: string };
      };
    }
  | { ok: false; reason: string } {
  const contract = opts.contract.trim().toLowerCase();
  const owner = opts.owner.trim().toLowerCase();
  const actionName = (opts.actionName ?? "withdraw").trim().toLowerCase();
  if (!NAME.test(contract)) return { ok: false, reason: "contract must be an Antelope name" };
  if (!NAME.test(owner)) return { ok: false, reason: "owner must be an Antelope name" };
  if (!NAME.test(actionName)) return { ok: false, reason: "action name must be an Antelope name" };
  const amount = opts.amount.trim();
  if (!amount) return { ok: false, reason: "amount is required" };
  return {
    ok: true,
    action: {
      account: contract,
      name: actionName,
      authorization: [{ actor: owner, permission: "active" }],
      data: { owner, amount },
    },
  };
}

export const RECOVERY_TARGETS = [
  { label: "Drops", account: "neftyblocksd" },
  { label: "Blends", account: "blend.nefty" },
  { label: "Packs", account: "neftyblocksp" },
] as const;
