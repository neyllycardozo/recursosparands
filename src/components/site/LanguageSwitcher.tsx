import { useEffect, useId, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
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
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const selectedOption = options.find((option) => option.value === locale) ?? options[0];

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !rootRef.current?.contains(event.target)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const chooseLanguage = (value: Locale) => {
    setLocale(value);
    setOpen(false);
    triggerRef.current?.focus();
  };

  return (
    <div
      ref={rootRef}
      className={compact ? "relative inline-flex items-center text-xs font-semibold" : "relative inline-flex items-center text-sm font-semibold"}
    >
      <button
        ref={triggerRef}
        type="button"
        aria-label={t("language.label")}
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((current) => !current)}
        className={[
          "inline-flex w-[10.75rem] max-w-full items-center justify-between gap-2 rounded-full border border-gray-500 bg-card px-3 font-sans font-semibold text-foreground shadow-sm",
          "transition-colors hover:border-primary hover:bg-accent/70",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-muted-foreground/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
          compact ? "h-9 text-xs" : "h-10 text-sm",
        ].join(" ")}
      >
        <span>{selectedOption.label}</span>
        <ChevronDown aria-hidden="true" className="h-4 w-4 shrink-0 text-primary opacity-90" />
      </button>

      {open && (
        <div
          id={menuId}
          aria-label={t("language.label")}
          className="absolute right-0 top-full z-[100] mt-1.5 min-w-[10.75rem] rounded-2xl border border-border bg-popover p-1.5 font-sans text-popover-foreground shadow-xl"
        >
          {options.map((option) => {
            const selected = option.value === locale;
            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={selected}
                onClick={() => chooseLanguage(option.value)}
                className={[
                  "flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2 text-left text-sm font-semibold transition-colors",
                  "text-foreground hover:bg-accent hover:text-accent-foreground",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  selected ? "text-primary" : "",
                ].join(" ")}
              >
                <span>{option.label}</span>
                {selected && <Check aria-hidden="true" className="h-4 w-4 shrink-0" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
