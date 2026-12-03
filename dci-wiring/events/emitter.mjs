// A23. Index emitter. Earn and receipt flags default off. Replay stays local.

import { createHash } from "node:crypto";

export const APP_NAME = "digitalcurrensy.com";
export const BASE_MAIN_SHA = "58efd5ee0c5a723cabb49fefeb611236a7643952";
const ON = new Set(["1", "true", "on", "yes"]);

export function flagOn(value) {
  return ON.has(String(value ?? "").trim().toLowerCase());
}

export function createEmitter(env = {}) {
  const seen = new Map();
  const earn = flagOn(env.DCI_EARN_ENABLED);
  const receipt = flagOn(env.DCI_INDEX_RECEIPTS_ENABLED);
  return {
    app: APP_NAME,
    earn,
    receipt,
    base_main_sha: BASE_MAIN_SHA,
    emit(payload) {
      const sha = createHash("sha256").update(JSON.stringify(payload ?? {})).digest("hex");
      const replay = seen.has(sha);
      if (!replay) seen.set(sha, true);
      return {
        app: APP_NAME,
        emitted: false,
        network: false,
        earn: false,
        receipt: false,
        reason: earn || receipt ? "emitter_off" : "flags_off",
        replay,
        sha,
        base_main_sha: BASE_MAIN_SHA,
      };
    },
  };
}
