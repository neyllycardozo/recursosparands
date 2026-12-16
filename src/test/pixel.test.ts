import { beforeEach, describe, expect, it, vi } from "vitest";

/** Trace de Cloudflare con la región pedida y el host de la página. */
function trace(loc: string): string {
  return `ip=1.2.3.4\nloc=${loc}\nh=${window.location.host}\n`;
}

async function loadConsent() {
  vi.resetModules();
  return import("@/lib/consent");
}

describe("pixel de Facebook", () => {
  beforeEach(() => {
    window.localStorage.clear();
    vi.unstubAllGlobals();
  });

  it("usa el pixel que dio el usuario", async () => {
    const { PIXEL_ID } = await import("@/lib/pixel");
    expect(PIXEL_ID).toBe("1031822686430537");
  });

  it("pide permiso donde la ley lo exige y no lo pide fuera", async () => {
    const { requiresConsent } = await loadConsent();
    expect(requiresConsent("DE")).toBe(true);
    expect(requiresConsent("BR")).toBe(true);
    expect(requiresConsent("US")).toBe(false);
    // Sin región resuelta se asume la región estricta.
    expect(requiresConsent("")).toBe(true);
  });

  it("rechazar deja de medir y aceptar vuelve a permitirlo", async () => {
    const consent = await loadConsent();
    consent.saveConsent("rejected", "DE");
    expect(await consent.advertisingAllowed()).toBe(false);
    consent.saveConsent("accepted", "DE");
    expect(await consent.advertisingAllowed()).toBe(true);
  });

  it("en región estricta aparece el aviso y no se mide", async () => {
    vi.stubGlobal("fetch", async () => new Response(trace("DE"), { status: 200 }));
    const consent = await loadConsent();
    expect(await consent.shouldShowBanner()).toBe(true);
    expect(await consent.advertisingAllowed()).toBe(false);
  });

  it("fuera de región estricta se mide sin aviso", async () => {
    vi.stubGlobal("fetch", async () => new Response(trace("US"), { status: 200 }));
    const consent = await loadConsent();
    expect(await consent.shouldShowBanner()).toBe(false);
    expect(await consent.advertisingAllowed()).toBe(true);
  });

  it("si falla la consulta de región, se asume la estricta", async () => {
    vi.stubGlobal("fetch", async () => {
      throw new Error("sin cdn");
    });
    const consent = await loadConsent();
    expect(await consent.shouldShowBanner()).toBe(true);
    expect(await consent.advertisingAllowed()).toBe(false);
  });

  it("una anotación a la lista no se cuenta dos veces", async () => {
    const { claimLeadEventId } = await import("@/lib/pixel");
    const first = claimLeadEventId("kit-energia");
    expect(first).toBeTruthy();
    expect(claimLeadEventId("kit-energia")).toBeNull();
    // Otro recurso es un resultado distinto y sí se cuenta.
    expect(claimLeadEventId("mapa-sensorial")).toBeTruthy();
  });
});
