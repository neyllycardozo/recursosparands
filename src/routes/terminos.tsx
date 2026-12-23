import { createFileRoute } from "@tanstack/react-router";
import { LanguageSwitcher } from "@/components/site/LanguageSwitcher";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/terminos")({
  head: () => ({
    meta: [
      { title: "Terms and conditions · Recursos para NDs" },
      { name: "description", content: "Terms of use for Recursos para NDs during the pre-launch stage." },
      { property: "og:title", content: "Terms and conditions · Recursos para NDs" },
      { property: "og:description", content: "Pre-launch terms of use." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: TermsPage,
});

function TermsPage() {
  const { t } = useI18n();
  return (
    <article className="mx-auto max-w-3xl space-y-4 px-5 py-16 text-lg">
      <div className="flex items-center justify-between gap-4">
        <p className="eyebrow">Recursos para NDs</p>
        <LanguageSwitcher compact />
      </div>
      <h1 className="font-display text-5xl">{t("terms.title")}</h1>
      <p className="rounded-xl bg-accent p-4 text-sm font-semibold">{t("terms.draft")}</p>
      <p>{t("terms.p1")}</p>
      <p>{t("terms.p2")}</p>
      <p>{t("terms.p3")}</p>
      <p className="border-t border-border pt-4 text-sm text-muted-foreground">{t("terms.languageNote")}</p>
    </article>
  );
}
