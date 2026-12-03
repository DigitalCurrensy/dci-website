import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { APP_NAME, createAuthAdapter, flagEnabled, liveKeyRefused, startSignIn } from "./adapter.mjs";
import { textScan } from "./s3b-text-scan.mjs";

const root = dirname(fileURLToPath(import.meta.url));
const fixture = JSON.parse(readFileSync(join(root, "fixture.json"), "utf8"));

test("flag defaults off and the name is digitalcurrensy.com", () => {
  const adapter = createAuthAdapter({});
  assert.equal(flagEnabled({}), false);
  assert.equal(adapter.enabled, false);
  assert.equal(adapter.app, APP_NAME);
  assert.equal(adapter.app, "digitalcurrensy.com");
  assert.equal(adapter.has_secret, false);
  assert.equal(adapter.network, false);
  assert.equal(adapter.pkce, "S256");
  assert.equal(adapter.method, "none");
  assert.equal(adapter.registered, false);
});

test("fixture matches the off adapter and has no secret field value", () => {
  assert.equal(fixture.app, "digitalcurrensy.com");
  assert.equal(fixture.has_secret, false);
  assert.equal(fixture.flag_default, "off");
  assert.equal(fixture.network, false);
  assert.equal(Object.hasOwn(fixture, "client_secret"), false);
});

test("start does not use the network when the flag is off or forced", () => {
  let calls = 0;
  const fetch = () => {
    calls += 1;
    throw new Error("network");
  };
  const off = startSignIn(createAuthAdapter({}), { fetch });
  assert.equal(off.reason, "flag_off");
  assert.equal(off.sent, false);
  const on = startSignIn(createAuthAdapter({ DCI_AUTH_ENABLED: "1" }), { fetch });
  assert.equal(on.reason, "network_refused");
  assert.equal(on.sent, false);
  assert.equal(calls, 0);
});

test("assembled live prefix is refused and is not stored", () => {
  const material = "sk_" + "live_" + "fixture";
  assert.equal(liveKeyRefused(material), true);
  const result = startSignIn(createAuthAdapter({}), { KEY_MATERIAL: material });
  assert.equal(result.reason, "live_key_refused");
  assert.equal(result.network, false);
});

test("S3b text scan", () => {
  const scan = textScan(root);
  assert.equal(scan.pass, true, scan.hits.join(","));
  assert.equal(scan.ui, false);
  assert.equal(scan.lighthouse, "NOT RUN");
  console.log("S3b text scan: PASS");
  console.log("Lighthouse: NOT RUN");
});
