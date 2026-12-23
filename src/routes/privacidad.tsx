import { createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { openCookieSettings } from "@/components/site/CookieBanner";
import { LanguageSwitcher } from "@/components/site/LanguageSwitcher";
import { useI18n } from "@/lib/i18n";
import { PRIVACY_NOTICE_VERSION } from "@/lib/apps-script";

export const Route = createFileRoute("/privacidad")({
  head: () => ({
    meta: [
      { title: "Privacy policy · Recursos para NDs" },
      { name: "description", content: "How Recursos para NDs collects and uses waitlist and suggestion data." },
      { property: "og:title", content: "Privacy policy · Recursos para NDs" },
      { property: "og:description", content: "Information about data processing at Recursos para NDs." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  const { t } = useI18n();
  return (
    <article className="mx-auto max-w-3xl space-y-5 px-5 py-16 text-base leading-relaxed text-foreground">
      <div className="flex items-center justify-between gap-4">
        <p className="eyebrow">Recursos para NDs</p>
        <LanguageSwitcher compact />
      </div>
      <h1 className="font-display text-4xl sm:text-5xl">{t("privacy.title")}</h1>
      <p className="text-sm text-muted-foreground">{t("privacy.updated")} · Versión {PRIVACY_NOTICE_VERSION}</p>
      <p className="rounded-xl border border-border bg-accent p-4 text-sm">{t("privacy.languageNote")}</p>

      <section className="space-y-2">
        <h2 className="text-xl font-bold">{t("privacy.s1")}</h2>
        <p>{t("privacy.s1p")}</p>
      </section>
      <section className="space-y-2">
        <h2 className="text-xl font-bold">{t("privacy.s2")}</h2>
        <p>{t("privacy.s2p1")}</p>
        <p>{t("privacy.s2p2")}</p>
        <p>{t("privacy.s2p3")}</p>
      </section>
      <section className="space-y-2">
        <h2 className="text-xl font-bold">{t("privacy.s3")}</h2>
        <p>{t("privacy.s3p1")}</p>
        <p>{t("privacy.s3p2")}</p>
        <p>{t("privacy.s3p3")}</p>
      </section>
      <section className="space-y-2">
        <h2 className="text-xl font-bold">{t("privacy.s4")}</h2>
        <p>{t("privacy.s4p1")}</p>
        <p>{t("privacy.s4p2")}</p>
      </section>
      <section className="space-y-2">
        <h2 className="text-xl font-bold">{t("privacy.s5")}</h2>
        <p>{t("privacy.s5p1")}</p>
        <p>{t("privacy.s5p2")}</p>
      </section>
      <section className="space-y-2">
        <h2 className="text-xl font-bold">{t("privacy.s6")}</h2>
        <p>{t("privacy.s6p1")}</p>
      </section>
      <div className="border-t border-border pt-5">
        <Button type="button" variant="sun" onClick={openCookieSettings}>{t("privacy.cookiesButton")}</Button>
      </div>
    </article>
  );
}
