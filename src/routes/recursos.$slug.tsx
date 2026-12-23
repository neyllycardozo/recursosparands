import { useEffect } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Check } from "lucide-react";
import { WaitlistForm } from "@/components/site/WaitlistForm";
import { getCategory, getProduct } from "@/data/catalog";
import { ProductPrice } from "@/components/site/ProductPrice";
import { BackgroundBulbs } from "@/components/site/BackgroundBulbs";
import { track } from "@/lib/leads";
import { useI18n } from "@/lib/i18n";
import { LanguageSwitcher } from "@/components/site/LanguageSwitcher";

export const Route = createFileRoute("/recursos/$slug")({
  loader: ({ params }) => {
    const product = getProduct(params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => {
    const p = loaderData?.product;
    const title = p ? `${p.name} · Recursos para NDs` : "Recurso no encontrado · Recursos para NDs";
    const desc = p ? `${p.description} ${p.problem}` : "Este recurso no existe.";
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:type", content: "product" },
        { name: "twitter:card", content: "summary_large_image" },
        ...(p ? [] : [{ name: "robots", content: "noindex" }]),
      ],
    };
  },
  notFoundComponent: ProductNotFound,
  component: ProductPage,
});

function ProductNotFound() {
  const { t } = useI18n();
  return (
    <div className="mx-auto max-w-xl px-5 py-24 text-center">
      <h1 className="font-display text-5xl">{t("product.notFound")}</h1>
      <Link to="/" hash="recursos" className="mt-6 inline-block font-semibold text-primary underline">{t("product.viewAll")}</Link>
      <div className="mt-6"><LanguageSwitcher compact /></div>
    </div>
  );
}

function ProductPage() {
  const { product: sourceProduct } = Route.useLoaderData();
  const { t, product, category, locale } = useI18n();
  const p = product(sourceProduct);
  const rawCategory = getCategory(p.category);
  const cat = rawCategory ? category(rawCategory) : undefined;
  const isAvailable = p.status === "available";

  useEffect(() => {
    track("product_view", sourceProduct.slug);
  }, [sourceProduct.slug]);

  useEffect(() => {
    const title = `${p.name} · Recursos para NDs`;
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", `${p.description} ${p.problem}`);
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", title);
    document.querySelector('meta[property="og:description"]')?.setAttribute("content", `${p.description} ${p.problem}`);
    void locale;
  }, [p.name, p.description, p.problem, locale]);

  return (
    <div className="site-page relative isolate">
      <BackgroundBulbs />
      <article className="relative z-10 mx-auto max-w-6xl px-5 py-12 md:py-16">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link to="/" hash="recursos" className="inline-flex items-center gap-2 text-sm font-semibold hover:text-primary">
            <ArrowLeft className="size-4" aria-hidden /> {t("nav.allResources")}
          </Link>
          <LanguageSwitcher compact />
        </div>
        <div className="mt-8 grid gap-12 md:grid-cols-[1.2fr_1fr]">
          <div>
            <div className="flex flex-wrap gap-2 text-xs font-bold">
              {cat && <span className="rounded-full bg-secondary px-3 py-1">{cat.name}</span>}
            </div>
            <h1 className="font-display mt-4 text-5xl sm:text-6xl">{p.name}</h1>
            <p className="mt-5 text-lg">{p.description}</p>

            <h2 className="mt-10 text-xl font-bold">{t("product.problem")}</h2>
            <p className="mt-2 text-muted-foreground">{p.problem}</p>
            <h2 className="mt-6 text-xl font-bold">{t("product.benefit")}</h2>
            <p className="mt-2 text-muted-foreground">{p.benefit}</p>

            <h2 className="mt-6 text-xl font-bold">{t("product.contents")}</h2>
            <p className="text-sm text-muted-foreground">{t("product.contentsNote")}</p>
            <ul className="mt-3 space-y-2">
              {p.proposedContents.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-brand-green text-foreground"><Check className="size-3.5" aria-hidden /></span>
                  {item}
                </li>
              ))}
            </ul>
            <dl className="mt-8 grid gap-4 rounded-2xl bg-paper p-5 text-sm">
              <div><dt className="font-semibold">{t("product.format")}</dt><dd className="text-muted-foreground">{p.format}</dd></div>
              <div><dt className="font-semibold">{t("product.price")}</dt><dd className="mt-2"><ProductPrice product={p} /></dd></div>
            </dl>
          </div>

          <aside className="relative overflow-hidden md:sticky md:top-24 md:self-start">
            <div className="relative z-20 rounded-t-xl border border-b-0 border-primary bg-primary p-6 text-primary-foreground">
              <p className="font-display text-3xl">{t("product.earlyTitle")}</p>
            </div>
            <div className="relative z-20 rounded-b-xl border border-border bg-card p-6 shadow-card">
              {isAvailable ? (
                <p className="text-sm">{t("product.availableNote")}</p>
              ) : (
                <p className="mb-4 text-sm text-muted-foreground">{t("product.waitlistNote")}</p>
              )}
              <WaitlistForm productSlug={sourceProduct.slug} productName={sourceProduct.name} displayProductName={p.name} />
            </div>
          </aside>
        </div>
      </article>
    </div>
  );
}
