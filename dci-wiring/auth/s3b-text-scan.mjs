import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const BANNED = ["lorem" + " ipsum", "<" + "button", "<" + "html", "<" + "form", "sign" + " in"];

export function textScan(dir) {
  const hits = [];
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (!statSync(path).isFile()) continue;
    if (name.endsWith(".test.mjs")) continue;
    const text = readFileSync(path, "utf8").toLowerCase();
    for (const word of BANNED) {
      if (text.includes(word)) hits.push(`${name}:${word}`);
    }
  }
  return { pass: hits.length === 0, hits, ui: false, lighthouse: "NOT RUN" };
}
