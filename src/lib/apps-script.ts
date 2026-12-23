export const PRIVACY_NOTICE_VERSION = "2026-12-22.1";

const APPS_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbzCCK9z7bsxiHepSXRa8qoBzBCQ35nfKyvxR2vCT58mP8kqywkuZcLPhLrQ4A5K4Xw/exec";

export type WaitlistSubmissionResult = {
  status: "created" | "duplicate";
};

/**
 * Sends a consented early-access signup through our same-origin server route.
 * The server forwards it to Apps Script and returns its real result, so the
 * browser can distinguish a new registration from an existing one.
 */
export async function sendToAppsScript(
  recurso: string,
  correo: string,
  versionAviso: string = PRIVACY_NOTICE_VERSION,
  website = "",
): Promise<WaitlistSubmissionResult> {
  const response = await fetch("/api/early-access", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "same-origin",
    body: JSON.stringify({
      recurso,
      correo,
      consentimiento: true,
      versionAviso,
      website,
    }),
  });

  let result: unknown;
  try {
    result = await response.json();
  } catch {
    throw new Error("El servidor devolvió una respuesta que no pudimos interpretar.");
  }

  if (!response.ok || !result || typeof result !== "object" || !("status" in result)) {
    throw new Error("No pudimos confirmar el registro en Google Sheets.");
  }

  const status = (result as { status?: unknown }).status;
  if (status !== "created" && status !== "duplicate") {
    throw new Error("No pudimos confirmar el registro en Google Sheets.");
  }

  return { status };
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
