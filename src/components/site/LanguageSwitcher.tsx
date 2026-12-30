import { useEffect, useId, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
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
        triggerRef.current?.focus({ preventScroll: true });
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  useEffect(() => {
    if (open) {
      rootRef.current
        ?.querySelector<HTMLButtonElement>("[data-language-option]")
        ?.focus();
    }
  }, [open]);

  const chooseLanguage = (value: Locale) => {
    setLocale(value);
    setOpen(false);
    triggerRef.current?.focus({ preventScroll: true });
  };

  const handleOptionKeyDown = (event: ReactKeyboardEvent<HTMLButtonElement>) => {
    const items = Array.from(
      rootRef.current?.querySelectorAll<HTMLButtonElement>("[data-language-option]") ?? [],
    );
    const currentIndex = items.indexOf(event.currentTarget);

    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const direction = event.key === "ArrowDown" ? 1 : -1;
      items[(currentIndex + direction + items.length) % items.length]?.focus();
    } else if (event.key === "Home") {
      event.preventDefault();
      items[0]?.focus();
    } else if (event.key === "End") {
      event.preventDefault();
      items[items.length - 1]?.focus();
    }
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
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((current) => !current)}
        onKeyDown={(event) => {
          if (!open && (event.key === "ArrowDown" || event.key === "Enter" || event.key === " ")) {
            event.preventDefault();
            setOpen(true);
          }
        }}
        className={[
          "inline-flex h-9 w-[10.75rem] max-w-full items-center justify-between gap-2 rounded-full border border-[#9ca3af] bg-card px-3 font-sans font-semibold text-foreground shadow-sm",
          "transition-colors hover:border-[#6b7280] hover:bg-accent/70 hover:ring-2 hover:ring-[#9ca3af] hover:ring-offset-1 hover:ring-offset-background",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-muted-foreground/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
          "text-sm",
        ].join(" ")}
      >
        <span>{selectedOption.label}</span>
        <ChevronDown aria-hidden="true" className={`h-4 w-4 shrink-0 text-primary opacity-90 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <div
          id={menuId}
          role="listbox"
          aria-label={t("language.label")}
          className="absolute right-0 top-full z-[100] mt-1.5 min-w-[10.75rem] overflow-hidden rounded-2xl border border-[#9ca3af] bg-popover p-1.5 font-sans text-popover-foreground shadow-xl"
        >
          {options.map((option) => {
            const selected = option.value === locale;
            return (
              <button
                key={option.value}
                type="button"
                role="option"
                aria-selected={selected}
                data-language-option
                onClick={() => chooseLanguage(option.value)}
                onKeyDown={handleOptionKeyDown}
                className={[
                  "flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-semibold transition-colors",
                  "text-foreground hover:bg-accent hover:text-accent-foreground",
                  "focus-visible:outline-none focus-visible:bg-accent focus-visible:text-accent-foreground",
                  selected ? "text-primary" : "",
                ].join(" ")}
              >
                <span>{option.label}</span>
                {selected && <Check aria-hidden="true" className="h-4 w-4 shrink-0 text-primary" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
