// Build the public site folder. Allowlist only: new root files stay in the repo
// and are not published. Vercel runs this (vercel.json buildCommand). No deploy here.
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const OUT = path.join(ROOT, "public");

const ALLOW_FILES = [
  "index.html",
  "robots.txt",
  "sitemap.xml",
  "llms.txt",
  "llms-full.txt",
  "ai.txt",
  "humans.txt",
  "dci-logo.png",
  "bg.mp4",
  "bg.webm",
  "whitepaper.pdf",
];

// Copied only when the folder exists, so later music routes can publish
// without turning this back into a skip list.
const ALLOW_DIRS = [
  "assets",
  "contact",
  "playlists",
  "privacy",
  "services",
  "distribution",
  "sync",
  "dci-gpt",
  "about",
  "submit",
];

const TEXT_EXT = new Set([".html", ".css", ".js", ".txt", ".xml", ".svg", ".json"]);
const BANNED_NAME = /readme|manifest|backup|review|preview/i;

function bannedPath(rel) {
  return rel.split(path.sep).some((part) => BANNED_NAME.test(part));
}

function htmlDump(buf) {
  const head = buf.slice(0, 64).toString("utf8").trimStart().toLowerCase();
  return head.startsWith("<!doctype") || head.startsWith("<html");
}

function publishBytes(buf, ext) {
  if (!TEXT_EXT.has(ext)) return buf;
  let text = buf.toString("utf8");
  text = text.replace(/ \u2014 /g, ". ");
  text = text.replace(/\u2014/g, ". ");
  text = text.replace(/\u2013/g, "-");
  text = text.replace(/Digital Currency/g, "Digital Currensy");
  return Buffer.from(text);
}

function copyFile(src, dest) {
  const ext = path.extname(src).toLowerCase();
  const buf = fs.readFileSync(src);
  if (ext === ".txt" && htmlDump(buf)) return false;
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, publishBytes(buf, ext));
  return true;
}

function copyDir(src, dest) {
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const from = path.join(src, entry.name);
    const rel = path.relative(ROOT, from);
    if (bannedPath(rel)) continue;
    const to = path.join(dest, entry.name);
    if (entry.isDirectory()) copyDir(from, to);
    else if (entry.isFile()) copyFile(from, to);
  }
}

function build() {
  fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(OUT);
  for (const name of ALLOW_FILES) {
    const src = path.join(ROOT, name);
    if (!fs.existsSync(src) || !fs.statSync(src).isFile()) continue;
    if (bannedPath(name)) continue;
    copyFile(src, path.join(OUT, name));
  }
  for (const name of ALLOW_DIRS) {
    const src = path.join(ROOT, name);
    if (!fs.existsSync(src) || !fs.statSync(src).isDirectory()) continue;
    copyDir(src, path.join(OUT, name));
  }
  // IndexNow key files are <key>.txt whose body is the key. Copy when present.
  for (const name of fs.readdirSync(ROOT)) {
    if (!/^[a-f0-9]{8,128}\.txt$/i.test(name)) continue;
    const src = path.join(ROOT, name);
    const body = fs.readFileSync(src, "utf8").trim();
    if (body.toLowerCase() !== name.slice(0, -4).toLowerCase()) continue;
    copyFile(src, path.join(OUT, name));
  }
  return OUT;
}

module.exports = { build, ALLOW_FILES, ALLOW_DIRS, OUT, BANNED_NAME };

if (require.main === module) {
  const out = build();
  console.log("public/ built:", fs.readdirSync(out).length, "entries");
}
