const APPS_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbzCCK9z7bsxiHepSXRa8qoBzBCQ35nfKyvxR2vCT58mP8kqywkuZcLPhLrQ4A5K4Xw/exec";

/** Sends the early-access signup to the owner's Google Apps Script (opaque no-cors response). */
export async function sendToAppsScript(recurso: string, correo: string) {
  await fetch(APPS_SCRIPT_URL, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({ recurso, correo }),
  });
}

/** Sends a visitor idea to the same Apps Script, tagged as a suggestion. */
export async function sendSuggestionToAppsScript(idea: string, correo: string) {
  await fetch(APPS_SCRIPT_URL, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({ tipo: "sugerencia", idea, correo }),
  });
}
