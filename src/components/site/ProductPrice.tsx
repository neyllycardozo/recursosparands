import { formatPrice, type Product } from "@/data/catalog";
import { useI18n } from "@/lib/i18n";

export function ProductPrice({ product }: { product: Product }) {
  const { t } = useI18n();
  return (
    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
      {product.regularPrice !== null && (
        <span className="text-sm text-muted-foreground">
          <span className="sr-only">{t("price.regular")} </span>
          <del>{formatPrice(product, product.regularPrice)}</del>
        </span>
      )}
      <span className="text-xl font-bold text-primary">
        <span className="sr-only">{t("price.launchPrice")} </span>
        {product.price === null ? t("price.toDefine") : formatPrice(product)}
      </span>
      <span className="text-xs text-muted-foreground">{t("price.launch")}</span>
    </div>
  );
}