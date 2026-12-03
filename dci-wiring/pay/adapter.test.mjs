import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { APP_NAME, createPay, flagEnabled } from "./adapter.mjs";
import { textScan } from "./s3b-text-scan.mjs";

const root = dirname(fileURLToPath(import.meta.url));
const fixture = JSON.parse(readFileSync(join(root, "fixture.json"), "utf8"));

test("pay flag defaults off, rail_off, fee order FOUNDER_FILL", () => {
  assert.equal(flagEnabled({}), false);
  assert.equal(process.env.PAYOUT_RAIL_ENABLED, undefined);
  const pay = createPay({});
  assert.equal(pay.enabled, false);
  assert.equal(pay.app, APP_NAME);
  assert.equal(pay.fee_order, "FOUNDER_FILL");
  assert.equal(pay.store_bps, 200);
  assert.equal(pay.pay_bps, 150);
  const checkout = pay.checkout({});
  assert.equal(checkout.reason, "flag_off");
  assert.equal(checkout.rail, "rail_off");
  assert.equal(checkout.sent, false);
  assert.equal(checkout.network, false);
  const payout = pay.requestPayout();
  assert.equal(payout.rail, "rail_off");
  assert.equal(payout.sent, false);
  assert.equal(fixture.rail, "rail_off");
  assert.equal(fixture.price ?? null, null);
});

test("forced flag still does not call the network and replays one local preview", () => {
  let calls = 0;
  globalThis.fetch = () => {
    calls += 1;
    throw new Error("network");
  };
  const pay = createPay({ DCI_PAY_ENABLED: "1" });
  const first = pay.checkout({ idempotency_key: "fix-1" });
  const second = pay.checkout({ idempotency_key: "fix-1" });
  assert.equal(first.reason, "network_refused");
  assert.equal(first.sent, false);
  assert.equal(first.path, "/v1/payment_intents");
  assert.equal(second.reason, "replay");
  assert.equal(second.replay, true);
  assert.equal(second.sent, false);
  assert.equal(pay.checkout({}).reason, "idempotency_required");
  assert.equal(calls, 0);
  delete globalThis.fetch;
});

test("assembled live prefix is refused", () => {
  const pay = createPay({ DCI_PAY_ENABLED: "1" });
  const result = pay.checkout({ key_material: "sk_" + "live_" + "fixture", idempotency_key: "fix-1" });
  assert.equal(result.reason, "live_key_refused");
  assert.equal(result.network, false);
  assert.equal(process.env.PAYOUT_RAIL_ENABLED, undefined);
});

test("S3b text scan", () => {
  const scan = textScan(root);
  assert.equal(scan.pass, true, scan.hits.join(","));
  console.log("S3b text scan: PASS");
  console.log("Lighthouse: NOT RUN");
});
