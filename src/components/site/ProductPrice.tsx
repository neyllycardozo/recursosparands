import { formatPrice, type Product } from "@/data/catalog";

export function ProductPrice({ product }: { product: Product }) {
  return (
    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
      {product.regularPrice !== null && (
        <span className="text-sm text-muted-foreground">
          <span className="sr-only">Precio regular: </span>
          <del>{formatPrice(product, product.regularPrice)}</del>
        </span>
      )}
      <span className="text-xl font-bold text-primary">
        <span className="sr-only">Precio de lanzamiento: </span>
        {formatPrice(product)}
      </span>
      <span className="text-xs text-muted-foreground">Lanzamiento</span>
    </div>
  );
}