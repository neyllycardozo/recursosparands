import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { categories, products } from "@/data/catalog";
import { track } from "@/lib/leads";
import { cn } from "@/lib/utils";
import { useI18n } from "@/lib/i18n";

/** Exploración de categorías. No es una evaluación ni un diagnóstico. */
export function NeedFinder({ trigger }: { trigger: ReactNode }) {
  const { t, category, product } = useI18n();
  const [open, setOpen] = useState(false);
  const [picked, setPicked] = useState<string | null>(null);
  const matches = products.filter((p) => p.category === picked);

  return (
    <Dialog open={open} onOpenChange={(o) => { setOpen(o); if (o) track("open_need_finder"); else setPicked(null); }}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="rounded-3xl bg-card sm:max-w-xl">
        <DialogHeader>
          <DialogTitle className="font-display text-3xl">{t("finder.title")}</DialogTitle>
          <DialogDescription>{t("finder.description")}</DialogDescription>
        </DialogHeader>
        <div className="grid gap-2 sm:grid-cols-2" role="radiogroup" aria-label={t("finder.needs")}>
          {categories.map((c) => (
            <button
              key={c.slug}
              type="button"
              role="radio"
              aria-checked={picked === c.slug}
              onClick={() => { setPicked(c.slug); track("need_pick", c.slug); }}
              className={cn(
                "flex items-center gap-3 rounded-2xl border-2 p-3 text-left text-sm font-semibold transition-colors",
                picked === c.slug ? "border-foreground bg-accent" : "border-border hover:border-foreground",
              )}
            >
              <span className={cn("grid size-9 shrink-0 place-items-center rounded-full", c.tone)}><c.icon className="size-4" aria-hidden /></span>
              {category(c).name}
            </button>
          ))}
        </div>
        {picked && (
          <div className="space-y-2 border-t pt-4" aria-live="polite">
            <p className="text-sm font-semibold">{t("finder.ideas")}</p>
            {matches.map((p) => (
              <Link key={p.slug} to="/recursos/$slug" params={{ slug: p.slug }} onClick={() => setOpen(false)}
                className={cn(buttonVariants({ variant: "line", size: "xl" }), "w-full justify-between")}>
                {product(p).name} <ArrowRight aria-hidden />
              </Link>
            ))}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
