import { useI18n, type Locale } from "@/lib/i18n";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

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
    <div className={compact ? "inline-flex items-center text-xs font-semibold" : "inline-flex items-center text-sm font-semibold"}>
      <span className="sr-only" id="language-switcher-label">
        {t("language.label")}
      </span>
      <Select value={locale} onValueChange={(value) => setLocale(value as Locale)}>
        <SelectTrigger
          aria-labelledby="language-switcher-label"
          className={[
            "w-[10.75rem] max-w-full rounded-full border border-transparent bg-card px-3 font-sans font-semibold text-foreground shadow-sm",
            "transition-colors hover:border-border hover:bg-accent/70",
            "focus:ring-2 focus:ring-muted-foreground/40 focus:ring-offset-2 focus:ring-offset-background",
            "[&>svg]:text-primary [&>svg]:opacity-90",
            compact ? "h-9 text-xs" : "h-10 text-sm",
          ].join(" ")}
        >
          <SelectValue />
        </SelectTrigger>
        <SelectContent
          align="end"
          sideOffset={6}
          className="min-w-[10.75rem] rounded-2xl border-border bg-popover p-1.5 font-sans text-popover-foreground shadow-xl"
        >
          {options.map((option) => (
            <SelectItem
              key={option.value}
              value={option.value}
              className="rounded-xl px-3 py-2 text-sm font-semibold text-foreground focus:bg-accent focus:text-accent-foreground data-[state=checked]:text-primary"
            >
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
