import { Link } from "@tanstack/react-router";
import { ArrowRight, FileText } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { getCategory, statusLabel, type Product } from "@/data/catalog";
import { ProductPrice } from "@/components/site/ProductPrice";
import { track } from "@/lib/leads";
import { cn } from "@/lib/utils";

export function ProductCard({ product }: { product: Product }) {
  const cat = getCategory(product.category);
  const Icon = cat?.icon ?? FileText;
  const cta = product.status === "available" ? "Ver recurso" : "Quiero acceso anticipado";
  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card">
      <div className="relative flex h-32 items-center justify-center bg-background">
        <div className="gradient-cool flex h-24 w-20 flex-col items-center justify-center gap-2 rounded-lg p-2">
          <Icon className="size-8 text-foreground" aria-hidden />
          <span className="font-display text-center text-[10px] text-foreground">{product.name}</span>
        </div>
        <span className="absolute left-4 top-4 rounded-full bg-paper px-3 py-1 text-xs font-bold text-foreground">
          {statusLabel[product.status]}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-6">
        <h3 className="font-display text-2xl">{product.name}</h3>
        <p className="text-sm"><strong>Para cuando:</strong> {product.problem}</p>
        <p className="text-sm text-muted-foreground"><strong className="text-foreground">Te ayuda a:</strong> {product.benefit}</p>
        <div className="mt-auto flex flex-wrap items-center gap-2 pt-2 text-xs font-semibold">
          <span className="rounded-full bg-secondary px-3 py-1">{product.format}</span>

        </div>
        <ProductPrice product={product} />
        <Link
          to="/recursos/$slug"
          params={{ slug: product.slug }}
          onClick={() => track("product_cta", product.slug)}
          className={cn(buttonVariants({ variant: product.status === "available" ? "brand" : "line", size: "xl" }), "mt-2 w-full whitespace-normal px-4 text-sm")}
        >
          {cta} <ArrowRight aria-hidden />
        </Link>
      </div>
    </article>
  );
}
