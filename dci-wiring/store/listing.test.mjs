import assert from "node:assert/strict";
import test from "node:test";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { readListing } from "./listing.mjs";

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

test("listing price is null FOUNDER_FILL and no submit is sent", () => {
  const listing = readListing(join(root, "listing.json"));
  assert.equal(listing.name, "digitalcurrensy.com");
  assert.equal(listing.price, null);
  assert.equal(listing.price_reason, "FOUNDER_FILL");
  assert.equal(listing.receipt_hook, "dci.receipt.app_sale.v1");
  assert.equal(listing.submit_sent, false);
  assert.equal(listing.sent, false);
  assert.equal(listing.network, false);
  assert.deepEqual(textScan(root), []);
  console.log("S3b: not applicable (no rendered UI)");
  console.log("S3b text scan: PASS");
  console.log("Lighthouse: NOT RUN");
});
