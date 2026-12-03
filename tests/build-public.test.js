const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const path = require("path");
const { build } = require("../scripts/build-public");

const ROOT = path.join(__dirname, "..");

function walk(dir, acc = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(p, acc);
    else acc.push(p);
  }
  return acc;
}

test("allowlist build drops internal files and banned names", () => {
  const out = build();
  const names = fs.readdirSync(out);
  for (const kept of ["index.html", "services", "contact", "playlists", "privacy", "llms.txt", "llms-full.txt", "whitepaper.pdf"]) {
    assert.ok(names.includes(kept), kept);
  }
  for (const gone of ["README.md", "ASSET_MANIFEST.txt", "asset-review.html", "asset-review-approved.html", "formatted.html", "index.backup-before-final-fix.html", "head-preview.txt", "CONTRIBUTING.md", "LICENSE", "LIVE_SITE_PRESERVATION_NOTES.md", "LIVE_SITE_REFERENCE_BUNDLE.md", "api", "tests", "scripts", "docs"]) {
    assert.equal(names.includes(gone), false, gone);
  }
  const files = walk(out);
  for (const file of files) {
    const base = path.basename(file);
    assert.equal(/readme|manifest|backup|review|preview/i.test(base), false, base);
  }
  const textExt = new Set([".html", ".css", ".js", ".txt", ".xml", ".svg", ".json"]);
  const blob = files
    .filter((f) => textExt.has(path.extname(f).toLowerCase()))
    .map((f) => fs.readFileSync(f, "utf8"))
    .join("\n");
  assert.equal(/calendly|cal\.com|kiwilaunch/i.test(blob), false);
  assert.equal(blob.includes("Digital Currency"), false);
  assert.equal(/[\u2014\u2013]/.test(blob), false);
  assert.equal(names.includes("ai.txt"), false);
  assert.equal(names.includes("humans.txt"), false);
});

test("live pages no longer point at the personal booking link", () => {
  const services = fs.readFileSync(path.join(ROOT, "services", "index.html"), "utf8");
  const contact = fs.readFileSync(path.join(ROOT, "contact", "index.html"), "utf8");
  assert.equal(/kiwilaunch|calendly|cal\.com/i.test(services + contact), false);
  assert.match(services, /#rate-card/);
  assert.match(contact, /mailto:info@digitalcurrensy\.com/);
  assert.equal(services.includes("\u2014") || services.includes("\u2013"), false);
  assert.equal(contact.includes("\u2014") || contact.includes("\u2013"), false);
});
