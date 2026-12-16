// Consentimiento para medición de anuncios (Meta Pixel).
//
// Regla: el permiso de publicidad se niega por defecto en las regiones donde la
// ley exige pedirlo, hasta que el visitante decide. Fuera de esas regiones el
// seguimiento normal queda activo sin aviso. Una respuesta explícita (sí o no)
// siempre manda sobre el defecto geográfico.

export type AdvertisingChoice = "accepted" | "rejected";

/** Cambia esta versión cuando cambie el texto del aviso: el registro la guarda. */
export const NOTICE_VERSION = "2026-11-02.1";

/** Texto que vio el visitante al aceptar o rechazar. */
export const NOTICE_TEXT =
  "Usamos la cookie de Facebook (Meta Pixel) para medir las visitas y las anotaciones a la lista de espera, y para que nuestros anuncios lleguen a las personas adecuadas. No guardamos datos de salud ni te vendemos tu correo. Puedes aceptar o rechazar, y cambiar tu decisión cuando quieras.";

const STORAGE_KEY = "rpn:advertising-consent";

/**
 * Regiones donde la ley exige pedir permiso antes de cargar un rastreador de
 * anuncios: EEE, Reino Unido, Suiza y Brasil.
 */
const CONSENT_REGIONS = new Set([
  "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU",
  "IS", "IE", "IT", "LV", "LI", "LT", "LU", "MT", "NL", "NO", "PL", "PT", "RO",
  "SK", "SI", "ES", "SE", "GB", "GI", "BR",
]);

export interface ConsentRecord {
  choice: AdvertisingChoice;
  region: string;
  /** Momento de la decisión, en ISO. */
  at: string;
  noticeVersion: string;
}

function store(): Storage | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

export function readConsent(): ConsentRecord | null {
  const raw = store()?.getItem(STORAGE_KEY);
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Partial<ConsentRecord>;
    if (parsed?.choice !== "accepted" && parsed?.choice !== "rejected") return null;
    return {
      choice: parsed.choice,
      region: typeof parsed.region === "string" ? parsed.region : "",
      at: typeof parsed.at === "string" ? parsed.at : "",
      noticeVersion: typeof parsed.noticeVersion === "string" ? parsed.noticeVersion : "",
    };
  } catch {
    return null;
  }
}

export function saveConsent(choice: AdvertisingChoice, region: string): ConsentRecord {
  const record: ConsentRecord = {
    choice,
    region,
    at: new Date().toISOString(),
    noticeVersion: NOTICE_VERSION,
  };
  store()?.setItem(STORAGE_KEY, JSON.stringify(record));
  return record;
}

/** Región del país en 2 letras, o "" cuando no se pudo resolver. */
async function lookupRegion(): Promise<string> {
  if (typeof window === "undefined") return "";
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 2000);
  try {
    const res = await fetch("/cdn-cgi/trace", { signal: controller.signal, cache: "no-store" });
    if (!res.ok) return "";
    const text = await res.text();
    const host = field(text, "h");
    // Un trace reescrito por un proxy no identifica al visitante real.
    if (host && host !== window.location.host) return "";
    const loc = field(text, "loc").toUpperCase();
    if (!loc || loc === "XX" || loc === "T1") return ""; // desconocida o Tor
    return loc;
  } catch {
    return "";
  } finally {
    clearTimeout(timer);
  }
}

function field(text: string, key: string): string {
  const match = new RegExp(`(?:^|\\n)${key}=([^\\r\\n]*)`).exec(text);
  return match?.[1]?.trim() ?? "";
}

let regionPromise: Promise<string> | null = null;

/** La región se consulta una sola vez por visita a la página. */
export function getRegion(): Promise<string> {
  if (typeof window === "undefined") return Promise.resolve("");
  if (!regionPromise) regionPromise = lookupRegion();
  return regionPromise;
}

/**
 * Sin región resuelta se asume la región estricta: más vale pedir permiso de más
 * que cargar el rastreador sin base legal.
 */
export function requiresConsent(region: string): boolean {
  return region === "" || CONSENT_REGIONS.has(region);
}

/** ¿Se puede medir publicidad ahora mismo? */
export async function advertisingAllowed(): Promise<boolean> {
  const record = readConsent();
  if (record) return record.choice === "accepted";
  return !requiresConsent(await getRegion());
}

/** ¿Debe aparecer el aviso? Solo donde hace falta y si nadie ha decidido aún. */
export async function shouldShowBanner(): Promise<boolean> {
  if (readConsent()) return false;
  return requiresConsent(await getRegion());
}

/** Avisa cuando otra pestaña cambió la decisión, para aplicarla al momento. */
export function onConsentChange(callback: (record: ConsentRecord | null) => void): () => void {
  if (typeof window === "undefined") return () => {};
  const handler = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) callback(readConsent());
  };
  window.addEventListener("storage", handler);
  return () => window.removeEventListener("storage", handler);
}
