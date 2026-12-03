// A06. Public PKCE adapter for digitalcurrensy.com. Flag default off. No network.

export const APP_NAME = "digitalcurrensy.com";
export const FLAG_NAME = "DCI_AUTH_ENABLED";

const ON = new Set(["1", "true", "on", "yes"]);

export function flagEnabled(env = {}) {
  return ON.has(String(env[FLAG_NAME] ?? "").trim().toLowerCase());
}

export function liveKeyRefused(value) {
  const text = String(value ?? "");
  return text.includes("sk_" + "live_");
}

export function createAuthAdapter(env = {}) {
  return {
    app: APP_NAME,
    flag: FLAG_NAME,
    enabled: flagEnabled(env),
    kind: "public",
    method: "none",
    pkce: "S256",
    has_secret: false,
    id_status: "unset",
    redirect_status: "unset",
    registered: false,
    network: false,
  };
}

export function startSignIn(adapter, env = {}) {
  if (liveKeyRefused(env.KEY_MATERIAL)) {
    return { ok: false, reason: "live_key_refused", network: false, sent: false };
  }
  if (!adapter.enabled) {
    return { ok: false, reason: "flag_off", network: false, sent: false, app: adapter.app };
  }
  return { ok: false, reason: "network_refused", network: false, sent: false, pkce: adapter.pkce };
}
