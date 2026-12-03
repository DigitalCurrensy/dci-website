import assert from "node:assert/strict";
import test from "node:test";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { BASE_MAIN_SHA, createEmitter, flagOn } from "./emitter.mjs";

const root = dirname(fileURLToPath(import.meta.url));
const BANNED = ["lorem" + " ipsum", "<" + "button", "<" + "html", "<" + "form"];

function textScan(dir) {
  const hits = [];
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (!statSync(path).isFile()) continue;
    const text = readFileSync(path, "utf8").toLowerCase();
    for (const word of BANNED) {
      if (text.includes(word)) hits.push(name);
    }
  }
  return hits;
}

test("emitter stays off and replay does not send", () => {
  assert.equal(flagOn(undefined), false);
  const emitter = createEmitter({});
  assert.equal(emitter.earn, false);
  assert.equal(emitter.receipt, false);
  assert.equal(emitter.app, "digitalcurrensy.com");
  assert.equal(emitter.base_main_sha, BASE_MAIN_SHA);
  assert.match(BASE_MAIN_SHA, /^[0-9a-f]{40}$/);
  let calls = 0;
  globalThis.fetch = () => {
    calls += 1;
    throw new Error("network");
  };
  const payload = { app: "digitalcurrensy.com", kind: "note" };
  const first = emitter.emit(payload);
  const second = emitter.emit(payload);
  assert.equal(first.emitted, false);
  assert.equal(first.reason, "flags_off");
  assert.equal(first.network, false);
  assert.equal(first.replay, false);
  assert.match(first.sha, /^[0-9a-f]{64}$/);
  assert.equal(second.replay, true);
  assert.equal(second.emitted, false);
  assert.equal(second.sha, first.sha);
  const forced = createEmitter({ DCI_EARN_ENABLED: "1", DCI_INDEX_RECEIPTS_ENABLED: "1" });
  const blocked = forced.emit(payload);
  assert.equal(blocked.emitted, false);
  assert.equal(blocked.reason, "emitter_off");
  assert.equal(blocked.earn, false);
  assert.equal(blocked.receipt, false);
  assert.equal(calls, 0);
  delete globalThis.fetch;
  assert.deepEqual(textScan(root), []);
  console.log("S3b: not applicable (no rendered UI)");
  console.log("S3b text scan: PASS");
  console.log("Lighthouse: NOT RUN");
});
