import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import {
  getRegion,
  onConsentChange,
  saveConsent,
  shouldShowBanner,
  type AdvertisingChoice,
} from "@/lib/consent";
import { applyConsent } from "@/lib/pixel";
import { useI18n } from "@/lib/i18n";

const OPEN_EVENT = "rpn:open-cookie-settings";

/** Vuelve a abrir el aviso para cambiar la decisión cuando sea. */
export function openCookieSettings(): void {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

export function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const [configuring, setConfiguring] = useState(false);
  const [allowAds, setAllowAds] = useState(false);

  useEffect(() => {
    let alive = true;
    void shouldShowBanner().then((show) => {
      if (alive) setVisible(show);
    });
    const reopen = () => {
      setConfiguring(false);
      setVisible(true);
    };
    window.addEventListener(OPEN_EVENT, reopen);
    return () => {
      alive = false;
      window.removeEventListener(OPEN_EVENT, reopen);
    };
  }, []);

  // Si otra pestaña decide, aquí se aplica al momento.
  useEffect(
    () =>
      onConsentChange((record) => {
        if (!record) return;
        applyConsent(record.choice);
        setVisible(false);
      }),
    [],
  );

  if (!visible) return null;

  async function decide(choice: AdvertisingChoice) {
    saveConsent(choice, await getRegion());
    applyConsent(choice);
    setVisible(false);
  }

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-50 px-4 pb-4">
      <section
        aria-label={t("cookie.aria")}
        className="pointer-events-auto mx-auto max-w-3xl rounded-3xl border-2 border-foreground bg-card p-5 shadow-card sm:p-6"
      >
        <p className="font-hand text-2xl text-primary">{t("cookie.title")}</p>
        <p className="mt-2 text-sm text-muted-foreground">{t("cookie.notice")}</p>

        {configuring && (
          <label className="mt-4 flex items-start gap-3 rounded-2xl bg-accent p-4 text-sm">
            <input
              type="checkbox"
              checked={allowAds}
              onChange={(e) => setAllowAds(e.target.checked)}
              className="mt-0.5 size-5 accent-[var(--brand-red)]"
            />
            <span>
              <strong className="text-foreground">{t("cookie.adLabel")}</strong> {t("cookie.adDescription")}
            </span>
          </label>
        )}

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <Button type="button" variant="brand" size="xl" onClick={() => void decide("accepted")}>
            Aceptar todas
          </Button>
          <Button type="button" variant="sun" size="xl" onClick={() => void decide("rejected")}>
            Rechazar
          </Button>
          {configuring ? (
            <Button
              type="button"
              variant="secondary"
              size="xl"
              onClick={() => void decide(allowAds ? "accepted" : "rejected")}
            >
              Guardar selección
            </Button>
          ) : (
            <button
              type="button"
              onClick={() => setConfiguring(true)}
              className="text-sm font-semibold underline underline-offset-4 hover:text-foreground"
            >
              Configurar cookies
            </button>
          )}
          <Link
            to="/privacidad"
            className="text-sm font-semibold underline underline-offset-4 hover:text-foreground"
          >
            Política de privacidad
          </Link>
        </div>
      </section>
    </div>
  );
}
