import { useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { ArrowRight, Loader2, WandSparkles } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { ProductPrice } from "@/components/site/ProductPrice";
import { getProduct } from "@/data/catalog";
import { advisorInputSchema, type ResourceRecommendation } from "@/lib/resource-advisor";
import { recommendResources } from "@/lib/resource-advisor.functions";
import { track } from "@/lib/leads";
import { cn } from "@/lib/utils";

export function ResourceAdvisor() {
  const recommend = useServerFn(recommendResources);
  const [situation, setSituation] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [recommendations, setRecommendations] = useState<ResourceRecommendation[]>([]);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (loading) return;
    const parsed = advisorInputSchema.safeParse({ situation });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Revisa tu descripción");
      return;
    }
    setLoading(true);
    setError(null);
    setRecommendations([]);
    track("ai_advisor_submit");
    try {
      const result = await recommend({ data: parsed.data });
      setRecommendations(result.recommendations);
      setError(result.error);
    } catch {
      setError("No pude buscar recomendaciones. Tu texto sigue aquí para que puedas intentarlo de nuevo.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="border-b border-border py-14 md:py-16" aria-labelledby="advisor-title">
      <div className="site-shell grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-12">
        <div className="max-w-xl">
          <p className="eyebrow">Si no sabes por dónde empezar</p>
          <span className="mt-4 grid size-10 place-items-center rounded-lg border border-border bg-accent text-primary">
            <WandSparkles className="size-5" aria-hidden />
          </span>
          <h2 id="advisor-title" className="font-display mt-4 text-4xl sm:text-5xl">Cuéntame qué te está costando</h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            Describe una situación y te mostraré recursos del catálogo que podrían servirte.
          </p>
          <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
            Es solo una orientación, no una evaluación. No escribas datos personales ni información de salud; tu descripción no se guarda.
          </p>
        </div>
        <div>
          <form onSubmit={onSubmit} noValidate className="rounded-2xl border border-border bg-card p-5 sm:p-6">
            <label htmlFor="advisor-situation" className="block text-sm font-semibold">¿Qué está pasando?</label>
            <textarea
              id="advisor-situation"
              rows={4}
              maxLength={600}
              value={situation}
              onChange={(event) => setSituation(event.target.value)}
              placeholder="Ej.: Tengo muchas cosas pendientes, no sé por cuál empezar y termino el día sin avanzar."
              className="mt-3 w-full resize-y rounded-xl border border-input bg-background p-4 text-sm leading-relaxed outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-ring"
              aria-describedby="advisor-count"
              aria-invalid={Boolean(error)}
            />
            <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <span id="advisor-count" className="text-xs text-muted-foreground">{situation.length}/600 caracteres</span>
              <Button type="submit" variant="line" size="lg" disabled={loading}>
                {loading ? <><Loader2 className="animate-spin" aria-hidden /> Buscando recursos…</> : <>Ver recursos para mí <ArrowRight aria-hidden /></>}
              </Button>
            </div>
          </form>
          <div aria-live="polite" className="mt-4">
            {error && <p role="alert" className="rounded-xl border border-border bg-card p-4 text-sm">{error}</p>}
            {recommendations.length > 0 && (
              <div className="grid gap-4 sm:grid-cols-2">
                {recommendations.map((recommendation) => {
                  const product = getProduct(recommendation.slug);
                  if (!product) return null;
                  return (
                    <article key={product.slug} className="rounded-xl border border-border bg-card p-4">
                      <h3 className="font-display text-2xl">{product.name}</h3>
                      <p className="mt-2 text-sm text-muted-foreground">{recommendation.reason}</p>
                      <div className="mt-4"><ProductPrice product={product} /></div>
                      <Link to="/recursos/$slug" params={{ slug: product.slug }} className={cn(buttonVariants({ variant: "line", size: "default" }), "mt-5 w-full")}>
                        Conocer este recurso <ArrowRight aria-hidden />
                      </Link>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
