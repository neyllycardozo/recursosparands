export const PRIVACY_NOTICE_VERSION = "2026-12-22.1";

const APPS_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbzCCK9z7bsxiHepSXRa8qoBzBCQ35nfKyvxR2vCT58mP8kqywkuZcLPhLrQ4A5K4Xw/exec";

/** Sends a consented early-access signup to Google Apps Script. */
export async function sendToAppsScript(
  recurso: string,
  correo: string,
  versionAviso: string = PRIVACY_NOTICE_VERSION,
) {
  await fetch(APPS_SCRIPT_URL, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({
      recurso,
      correo,
      consentimiento: true,
      versionAviso,
    }),
  });
}

/** Sends a visitor idea and, when supplied, the separate contact permission. */
export async function sendSuggestionToAppsScript(
  idea: string,
  correo: string,
  consentimiento: boolean,
  versionAviso: string = PRIVACY_NOTICE_VERSION,
) {
  await fetch(APPS_SCRIPT_URL, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({
      tipo: "sugerencia",
      idea,
      correo,
      consentimiento: Boolean(correo) && consentimiento === true,
      versionAviso: correo && consentimiento === true ? versionAviso : "",
    }),
  });
}
