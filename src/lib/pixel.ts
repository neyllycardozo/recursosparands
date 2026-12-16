// Meta Pixel (Facebook) para este proyecto.
//
// El pixel solo se carga cuando la medición de publicidad está permitida:
// consentimiento explícito aceptado, o región donde no hace falta pedirlo.
// No enviamos identificadores de personas: solo visitas y anotaciones.

import {
  advertisingAllowed,
  type AdvertisingChoice,
} from "@/lib/consent";

export const PIXEL_ID = "1031822686430537";

const LEAD_KEY = "rpn:lead-event:";

interface Fbq {
  (...args: unknown[]): void;
  callMethod?: (...args: unknown[]) => void;
  queue?: unknown[][];
  push?: unknown;
  loaded?: boolean;
  version?: string;
}

declare global {
  interface Window {
    fbq?: Fbq;
    _fbq?: Fbq;
  }
}

let installed = false;

/** Fragmento base de Meta, reescrito en TypeScript conservando su forma. */
function installBase(): void {
  const w = window;
  if (w.fbq) return;

  const fbq = function (...args: unknown[]) {
    if (fbq.callMethod) fbq.callMethod.apply(fbq, args);
    else fbq.queue?.push(args);
  } as Fbq;

  if (!w._fbq) w._fbq = fbq;
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = "2.0";
  fbq.queue = [];
  w.fbq = fbq;

  const script = document.createElement("script");
  script.async = true;
  script.src = "https://connect.facebook.net/en_US/fbevents.js";
  const first = document.getElementsByTagName("script")[0];
  if (first?.parentNode) first.parentNode.insertBefore(script, first);
  else document.head.appendChild(script);
}

function call(...args: unknown[]): void {
  const fbq = window.fbq;
  if (!fbq) return;
  if (typeof fbq.callMethod === "function") fbq.callMethod.apply(fbq, args);
  else fbq.queue?.push(args);
}

/** Carga el pixel y cuenta la visita. No hace nada si ya está cargado. */
function start(): void {
  if (installed) return;
  installed = true;
  installBase();
  call("init", PIXEL_ID, {}, { agent: "lovable" });
  call("track", "PageView");
}

/** Carga el pixel si la medición está permitida. Llamado al montar la app. */
export async function initPixel(): Promise<void> {
  if (typeof window === "undefined" || installed) return;
  if (!(await advertisingAllowed())) return;
  start();
}

/** Aplica un cambio de consentimiento sin recargar la página. */
export function applyConsent(choice: AdvertisingChoice): void {
  if (typeof window === "undefined") return;
  if (choice === "accepted") {
    if (installed) call("consent", "grant");
    else start();
  } else if (installed) {
    call("consent", "revoke");
  }
}

function newEventId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

/**
 * Reserva el identificador de una anotación a la lista de espera. Devuelve null
 * si esa persona ya fue contada para este recurso, para no contarla dos veces.
 */
export function claimLeadEventId(productSlug: string): string | null {
  if (typeof window === "undefined") return null;
  const key = LEAD_KEY + productSlug.slice(0, 80);
  try {
    if (window.localStorage.getItem(key)) return null;
    const id = newEventId();
    window.localStorage.setItem(key, id);
    return id;
  } catch {
    return newEventId();
  }
}

/** Registra la anotación confirmada como Lead. No envía nada sin permiso. */
export async function trackWaitlistLead(productSlug: string): Promise<void> {
  if (typeof window === "undefined") return;
  if (!(await advertisingAllowed())) return;
  const eventId = claimLeadEventId(productSlug);
  if (!eventId) return;
  start();
  call("track", "Lead", {}, { eventID: eventId });
}
