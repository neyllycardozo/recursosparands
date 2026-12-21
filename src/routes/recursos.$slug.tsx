import { useEffect } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Check } from "lucide-react";
import { WaitlistForm } from "@/components/site/WaitlistForm";
import { getCategory, getProduct } from "@/data/catalog";
import { ProductPrice } from "@/components/site/ProductPrice";
import { BackgroundBulbs } from "@/components/site/BackgroundBulbs";
import { track } from "@/lib/leads";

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
  notFoundComponent: () => (
    <div className="mx-auto max-w-xl px-5 py-24 text-center">
      <h1 className="font-display text-5xl">No encontramos ese recurso</h1>
      <Link to="/" hash="recursos" className="mt-6 inline-block font-semibold text-primary underline">Ver todos los recursos</Link>
    </div>
  ),
  component: ProductPage,
});

function ProductPage() {
  const { product: p } = Route.useLoaderData();
  const cat = getCategory(p.category);
  const isAvailable = p.status === "available";

  useEffect(() => {
    track("product_view", p.slug);
  }, [p.slug]);
  return (
    <div className="site-page relative isolate">
      <BackgroundBulbs />
      <article className="relative z-10 mx-auto max-w-6xl px-5 py-12 md:py-16">
      <Link to="/" hash="recursos" className="inline-flex items-center gap-2 text-sm font-semibold hover:text-primary">
        <ArrowLeft className="size-4" aria-hidden /> Todos los recursos
      </Link>
      <div className="mt-8 grid gap-12 md:grid-cols-[1.2fr_1fr]">
        <div>
          <div className="flex flex-wrap gap-2 text-xs font-bold">
            {cat && <span className="rounded-full bg-secondary px-3 py-1">{cat.name}</span>}
          </div>
          <h1 className="font-display mt-4 text-5xl sm:text-6xl">{p.name}</h1>
          <p className="mt-5 text-lg">{p.description}</p>

          <h2 className="mt-10 text-xl font-bold">El problema</h2>
          <p className="mt-2 text-muted-foreground">{p.problem}</p>
          <h2 className="mt-6 text-xl font-bold">Lo que te ayudará a facilitar</h2>
          <p className="mt-2 text-muted-foreground">{p.benefit}</p>

          <h2 className="mt-6 text-xl font-bold">Qué incluirá</h2>
          <p className="text-sm text-muted-foreground">Puede cambiar según lo que nos cuente la comunidad.</p>
          <ul className="mt-3 space-y-2">
            {p.proposedContents.map((c) => (
              <li key={c} className="flex items-start gap-3">
                <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-brand-green text-foreground"><Check className="size-3.5" aria-hidden /></span>
                {c}
              </li>
            ))}
          </ul>
          <dl className="mt-8 grid gap-4 rounded-2xl bg-paper p-5 text-sm">
            <div><dt className="font-semibold">Formato</dt><dd className="text-muted-foreground">{p.format}</dd></div>
            <div><dt className="font-semibold">Precio</dt><dd className="mt-2"><ProductPrice product={p} /></dd></div>
          </dl>
        </div>

        <aside className="relative overflow-hidden md:sticky md:top-24 md:self-start">
          <div className="relative z-20 rounded-t-xl border border-b-0 border-primary bg-primary p-6 text-primary-foreground">
            <p className="font-display text-3xl">Acceso anticipado</p>
          </div>
          <div className="relative z-20 rounded-b-xl border border-border bg-card p-6 shadow-card">
            {isAvailable ? (
              <p className="text-sm">La compra en línea se habilitará pronto. Por ahora, anótate para recibir el enlace.</p>
            ) : (
              <p className="mb-4 text-sm text-muted-foreground">
                Estamos afinando los últimos detalles de esta herramienta junto a la comunidad. Déjanos tu correo para avisarte apenas salga y enviarte acceso anticipado (sin costo ni compromiso).
              </p>
            )}
            <WaitlistForm productSlug={p.slug} productName={p.name} />
          </div>
        </aside>
      </div>
      </article>
    </div>
  );
}
