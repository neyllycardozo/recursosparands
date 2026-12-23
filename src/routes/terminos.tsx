import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { LanguageSwitcher } from "@/components/site/LanguageSwitcher";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/terminos")({
  head: () => ({
    meta: [
      { title: "Términos y condiciones · Recursos para NDs" },
      { name: "description", content: "Condiciones de uso de Recursos para NDs durante la etapa de prelanzamiento." },
      { property: "og:title", content: "Términos y condiciones · Recursos para NDs" },
      { property: "og:description", content: "Condiciones de uso durante la etapa de prelanzamiento." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: TermsPage,
});

function TermsPage() {
  const { t, locale } = useI18n();
  useEffect(() => {
    const title = t("terms.title") + " · Recursos para NDs";
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", t("terms.metaDescription"));
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", title);
    document.querySelector('meta[property="og:description"]')?.setAttribute("content", t("terms.metaDescription"));
  }, [locale, t]);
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
