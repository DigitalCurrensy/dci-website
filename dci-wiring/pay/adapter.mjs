// A12. DCI Pay checkout adapter. Flag default off. Payout rail_off. No network.

export const APP_NAME = "digitalcurrensy.com";
export const FLAG_NAME = "DCI_PAY_ENABLED";
export const INTENT_PATH = "/v1/payment_intents";

const ON = new Set(["1", "true", "on", "yes"]);

export function flagEnabled(env = {}) {
  return ON.has(String(env[FLAG_NAME] ?? "").trim().toLowerCase());
}

export function liveKeyRefused(value) {
  return String(value ?? "").includes("sk_" + "live_");
}

export function createPay(env = {}) {
  const seen = new Map();
  return {
    app: APP_NAME,
    enabled: flagEnabled(env),
    fee_order: "FOUNDER_FILL",
    store_bps: 200,
    pay_bps: 150,
    checkout(input = {}) {
      if (liveKeyRefused(input.key_material)) {
        return { ok: false, reason: "live_key_refused", network: false, sent: false, rail: "rail_off" };
      }
      if (!flagEnabled(env)) {
        return {
          ok: false,
          reason: "flag_off",
          network: false,
          sent: false,
          rail: "rail_off",
          fee_order: "FOUNDER_FILL",
          app: APP_NAME,
        };
      }
      const idem = input.idempotency_key;
      if (!idem) {
        return { ok: false, reason: "idempotency_required", network: false, sent: false, rail: "rail_off" };
      }
      if (seen.has(idem)) {
        return { ok: false, reason: "replay", network: false, sent: false, rail: "rail_off", path: INTENT_PATH, replay: true };
      }
      seen.set(idem, true);
      return {
        ok: false,
        reason: "network_refused",
        network: false,
        sent: false,
        rail: "rail_off",
        path: INTENT_PATH,
        replay: false,
        fee_order: "FOUNDER_FILL",
      };
    },
    requestPayout() {
      return { ok: false, rail: "rail_off", network: false, sent: false, reason: "rail_off" };
    },
  };
}
