import { useI18n, type Locale } from "@/lib/i18n";

const options: { value: Locale; label: string }[] = [
  { value: "es", label: "Español" },
  { value: "en", label: "English" },
  { value: "pt-BR", label: "Português (Brasil)" },
  { value: "pt-PT", label: "Português (Portugal)" },
  { value: "fr", label: "Français" },
];

export function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const { locale, setLocale, t } = useI18n();

  return (
    <label className={compact ? "inline-flex items-center text-xs font-semibold" : "inline-flex items-center text-sm font-semibold"}>
      <span className="sr-only">{t("language.label")}</span>
      <select
        aria-label={t("language.label")}
        value={locale}
        onChange={(event) => setLocale(event.target.value as Locale)}
        className={[
          "h-9 w-[10.75rem] max-w-full rounded-full border border-border bg-card px-3 font-sans font-semibold text-foreground shadow-sm outline-none",
          "transition-colors hover:border-primary hover:bg-accent/70",
          "focus-visible:ring-2 focus-visible:ring-muted-foreground/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
          compact ? "text-xs" : "text-sm",
        ].join(" ")}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value} className="bg-popover text-popover-foreground">
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}
