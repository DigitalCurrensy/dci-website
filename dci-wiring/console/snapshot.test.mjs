import assert from "node:assert/strict";
import test from "node:test";
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { tmpdir } from "node:os";
import { fileURLToPath } from "node:url";
import { readSnapshot } from "./snapshot.mjs";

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

test("console snapshot is unread and fail closed", () => {
  const snap = readSnapshot(join(root, "snapshot.json"));
  assert.equal(snap.app, "digitalcurrensy.com");
  assert.equal(snap.read, "unread");
  assert.equal(snap.collector, "fail_closed");
  assert.equal(snap.secrets, false);
  assert.equal(snap.network, false);
  assert.equal(snap.fetched, false);
  assert.match(snap.base_main_sha, /^[0-9a-f]{40}$/);
  const bad = { ...snap, read: "read" };
  delete bad.fetched;
  const file = join(tmpdir(), "dci-website-console-bad.json");
  writeFileSync(file, JSON.stringify(bad));
  assert.throws(() => readSnapshot(file), /fail_closed/);
  assert.deepEqual(textScan(root), []);
  console.log("S3b: not applicable (no rendered UI)");
  console.log("S3b text scan: PASS");
  console.log("Lighthouse: NOT RUN");
});
