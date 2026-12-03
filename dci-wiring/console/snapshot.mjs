// A29. Read only console snapshot. Unread. Fail closed. No network.

import { readFileSync } from "node:fs";

const ALLOWED = new Set(["app", "repo", "read", "collector", "secrets", "network", "base_main_sha"]);

export function readSnapshot(path) {
  const snap = JSON.parse(readFileSync(path, "utf8"));
  const keys = Object.keys(snap);
  if (keys.some((key) => !ALLOWED.has(key))) {
    throw new Error("fail_closed");
  }
  if (snap.app !== "digitalcurrensy.com") throw new Error("fail_closed");
  if (snap.read !== "unread") throw new Error("fail_closed");
  if (snap.collector !== "fail_closed") throw new Error("fail_closed");
  if (snap.secrets !== false) throw new Error("fail_closed");
  if (snap.network !== false) throw new Error("fail_closed");
  return { ...snap, fetched: false };
}
