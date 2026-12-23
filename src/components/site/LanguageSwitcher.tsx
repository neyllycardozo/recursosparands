import { useI18n, type Locale } from "@/lib/i18n";

const options: { value: Locale; labelKey: string }[] = [
  { value: "es", labelKey: "language.es" },
  { value: "en", labelKey: "language.en" },
  { value: "pt-BR", labelKey: "language.ptBR" },
  { value: "pt-PT", labelKey: "language.ptPT" },
  { value: "fr", labelKey: "language.fr" },
];

export function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const { locale, setLocale, t } = useI18n();
  return (
    <label className={compact ? "inline-flex items-center gap-2 text-xs font-semibold" : "inline-flex items-center gap-2 text-sm font-semibold"}>
      <span className="sr-only">{t("language.label")}</span>
      <select
        aria-label={t("language.label")}
        value={locale}
        onChange={(event) => setLocale(event.target.value as Locale)}
        className="h-10 max-w-full rounded-full border border-border bg-background px-3 text-foreground outline-none transition-colors hover:border-foreground focus-visible:ring-2 focus-visible:ring-ring"
      >
        {options.map((option) => <option key={option.value} value={option.value}>{t(option.labelKey)}</option>)}
      </select>
    </label>
  );
}
