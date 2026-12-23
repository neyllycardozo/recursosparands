import { Link } from "@tanstack/react-router";
import { ArrowRight, FileText } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { getCategory, statusLabel, type Product } from "@/data/catalog";
import { ProductPrice } from "@/components/site/ProductPrice";
import { track } from "@/lib/leads";
import { cn } from "@/lib/utils";
import { useI18n } from "@/lib/i18n";

export function ProductCard({ product }: { product: Product }) {
  const { t, category } = useI18n();
  const rawCategory = getCategory(product.category);
  const cat = rawCategory ? category(rawCategory) : undefined;
  const Icon = cat?.icon ?? FileText;
  const cta = product.status === "available" ? t("product.view") : t("product.earlyAccess");

  return (
    <article className="product-card flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card">
      <div className="relative flex min-h-[76px] items-center justify-between gap-3 bg-secondary/80 px-4 py-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-border bg-accent text-primary">
          <Icon className="size-5" aria-hidden />
        </span>
        <span className="rounded-full border border-border bg-background/80 px-3 py-1 text-[10px] font-semibold text-primary">
          {t("status."+product.status)}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-2.5 p-4 sm:p-5">
        <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-primary">{cat?.name ?? t("product.resource")}</p>
        <h3 className="font-display text-2xl leading-tight">{product.name}</h3>
        <p className="text-xs leading-relaxed text-foreground/90"><strong>{t("product.forWhen")}</strong> {product.problem}</p>
        <p className="text-xs leading-relaxed text-muted-foreground"><strong className="text-foreground">{t("product.helps")}</strong> {product.benefit}</p>
        <div className="mt-auto flex flex-wrap items-center gap-2 pt-2 text-[10px] font-semibold">
          <span className="rounded-full bg-secondary px-3 py-1.5 text-primary">{product.format}</span>
        </div>
        <ProductPrice product={product} />
        <Link
          to="/recursos/$slug"
          params={{ slug: product.slug }}
          onClick={() => track("product_cta", product.slug)}
          className={cn(buttonVariants({ variant: product.status === "available" ? "brand" : "line", size: "lg" }), "mt-1 w-full whitespace-normal px-3 text-xs")}
        >
          {cta} <ArrowRight aria-hidden />
        </Link>
      </div>
    </article>
  );
}
