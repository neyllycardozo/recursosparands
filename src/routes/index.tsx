import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect } from "react";
import { ArrowDown, ArrowUpRight, Clock3, Compass, Instagram, SlidersHorizontal, Sparkles } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ProductCard } from "@/components/site/ProductCard";
import { NeedFinder } from "@/components/site/NeedFinder";
import { SuggestionDialog } from "@/components/site/SuggestionDialog";
import { BackgroundBulbs } from "@/components/site/BackgroundBulbs";
import { Logo } from "@/components/site/SiteHeader";
import { LanguageSwitcher } from "@/components/site/LanguageSwitcher";
import { useI18n } from "@/lib/i18n";
import { openCookieSettings } from "@/components/site/CookieBanner";
import { products, INSTAGRAM_URL } from "@/data/catalog";
import { track } from "@/lib/leads";
import { cn } from "@/lib/utils";

const TITLE = "Recursos para NDs · Herramientas para una vida que funcione contigo";
const DESC = "Recursos digitales prácticos para personas neurodivergentes: organización, energía, sobrecarga sensorial, rutinas y viajes. Un proyecto de Turismo para NDs.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function getFaqs(t: (key: string) => string): [string, string][] {
  return [
  [t("faq.q1"), t("faq.a1")],
  [t("faq.q2"), t("faq.a2")],
  [t("faq.q3"), t("faq.a3")],
  [t("faq.q4"), t("faq.a4")],
  [t("faq.q5"), t("faq.a5")],
  [t("faq.q6"), t("faq.a6")],
  [t("faq.q7"), t("faq.a7")],
  ];
}

function Index() {
  const { t, product, locale } = useI18n();
  useEffect(() => {
    const title = `${t("catalog.title")} · Recursos para NDs`;
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", t("catalog.description"));
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", title);
    document.querySelector('meta[property="og:description"]')?.setAttribute("content", t("catalog.description"));
  }, [locale, t]);
  return (
    <div className="site-page relative isolate">
      <BackgroundBulbs />
      <header className="site-header sticky top-0 z-40 border-b border-border backdrop-blur">
        <div className="site-shell flex min-h-16 items-center justify-between gap-4 py-2">
          <Logo />
          <nav aria-label="Principal" className="hidden items-center gap-8 text-sm font-semibold md:flex">
            <Link to="/" hash="recursos" className="site-nav-link">{t("nav.resources")}</Link>
            <Link to="/" hash="sobre" className="site-nav-link">{t("nav.about")}</Link>
            <Link to="/" hash="preguntas" className="site-nav-link">{t("nav.faq")}</Link>
          </nav>
          <div className="flex items-center gap-2"><LanguageSwitcher compact /><SuggestionDialog trigger={<Button variant="soft" size="lg">{t("suggest.button")} <ArrowUpRight aria-hidden /></Button>} /></div>
        </div>
      </header>

      <main className="relative z-10">
        {/* HERO */}
        <section className="border-b border-border">
          <div className="site-shell grid items-center gap-10 py-12 md:grid-cols-[minmax(0,1.12fr)_minmax(300px,0.88fr)] md:gap-12 md:py-16 lg:py-20">
            <div className="min-w-0">
              <p className="eyebrow">{t("hero.eyebrow")}</p>
              <h1 className="font-display mt-4 max-w-3xl text-5xl text-foreground sm:text-6xl lg:text-[4.25rem]">
                {t("hero.titleStart")} <span className="text-cool-highlight">{t("hero.titleHighlight")}</span>{t("hero.titleEnd")}
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                {t("hero.description")}
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link to="/" hash="recursos" onClick={() => track("hero_explore")} className={buttonVariants({ variant: "line", size: "xl" })}>
                  {t("nav.explore")} <ArrowDown aria-hidden />
                </Link>
                <NeedFinder trigger={<Button variant="soft" size="xl"><Compass aria-hidden /> {t("hero.finder")}</Button>} />
              </div>
            </div>
            <div className="hero-illustration relative mx-auto w-full max-w-[470px] overflow-hidden rounded-3xl border border-border bg-card p-7 sm:p-8">
              <div aria-hidden className="absolute inset-10 rounded-full border border-border" />
              <div aria-hidden className="absolute inset-16 rounded-full bg-accent/60" />
              <img src="/assets/avatar-transparent.png" alt="" aria-hidden className="relative mx-auto h-auto w-56 sm:w-72" />
              <span className="eyebrow absolute bottom-5 left-5 rounded-md border border-border bg-background/90 px-3 py-1.5">{t("hero.tag")}</span>
            </div>
          </div>
        </section>

        {/* VALOR */}
        <section className="border-b border-border py-14 md:py-16">
          <div className="site-shell">
            <div className="grid gap-5 md:grid-cols-2 md:items-end">
              <div>
                <p className="eyebrow">{t("value.eyebrow")}</p>
                <h2 className="font-display mt-3 max-w-2xl text-4xl sm:text-5xl">{t("value.title")}</h2>
              </div>
              <p className="max-w-lg text-base leading-relaxed text-muted-foreground md:justify-self-end">
                {t("value.description")}
              </p>
            </div>
            <div className="mt-8 grid gap-3 md:grid-cols-3">
              {[
                { t: t("value.daily"), d: t("value.dailyDesc"), Icon: Sparkles },
                { t: t("value.flexible"), d: t("value.flexibleDesc"), Icon: SlidersHorizontal },
                { t: t("value.pace"), d: t("value.paceDesc"), Icon: Clock3 },
              ].map(({ t, d, Icon }) => (
                <article key={t} className="value-card rounded-xl border border-border bg-card p-5">
                  <Icon className="size-5 text-primary" aria-hidden />
                  <h3 className="mt-3 text-base font-bold">{t}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{d}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CATÁLOGO */}
        <section id="recursos" className="scroll-mt-20 border-b border-border py-14 md:py-16" aria-labelledby="prod-title">
          <div className="site-shell">
            <p className="eyebrow">{t("catalog.eyebrow")}</p>
            <h2 id="prod-title" className="font-display mt-3 text-4xl sm:text-5xl">{t("catalog.title")}</h2>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-muted-foreground">
              {t("catalog.description")}
            </p>
            <p className="mt-3 inline-flex rounded-full border border-border bg-accent px-3 py-1.5 text-xs font-semibold text-primary">
              {t("catalog.launch")}
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((p) => <ProductCard key={p.slug} product={product(p)} />)}
            </div>
          </div>
        </section>

        {/* SOBRE EL PROYECTO */}
        <section id="sobre" className="scroll-mt-20 border-b border-border py-14 md:py-16" aria-labelledby="about-title">
          <div className="site-shell grid items-center gap-8 md:grid-cols-[0.72fr_1.28fr] md:gap-12">
            <div className="about-logo-card grid min-h-72 place-items-center rounded-2xl border border-border p-6 sm:p-8">
              <img src="/assets/turismo-para-nds.svg" alt="Turismo para NDs, el proyecto de origen" loading="lazy" className="block h-56 w-56 max-w-full object-contain sm:h-64 sm:w-64" />
            </div>
            <div>
              <p className="eyebrow">{t("about.eyebrow")}</p>
              <h2 id="about-title" className="font-display mt-3 max-w-2xl text-4xl sm:text-5xl">{t("about.title")}</h2>
              <div className="mt-5 max-w-3xl space-y-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                <p>{t("about.p1")}</p>
                <p>{t("about.p2")}</p>
                <p>{t("about.p3")}</p>
              </div>
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" onClick={() => track("instagram_click")}
                className={cn(buttonVariants({ variant: "line", size: "lg" }), "mt-5")}>
                {t("about.follow")} <ArrowUpRight aria-hidden />
              </a>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="preguntas" className="scroll-mt-20 border-b border-border py-14 md:py-16" aria-labelledby="faq-title">
          <div className="site-shell grid gap-8 md:grid-cols-[0.62fr_1.38fr] md:gap-12">
            <div>
              <p className="eyebrow">{t("faq.eyebrow")}</p>
              <h2 id="faq-title" className="font-display mt-3 text-4xl sm:text-5xl">{t("faq.title")}</h2>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
                {t("faq.description")}
              </p>
              <div className="mt-6 flex flex-col items-start gap-3 text-sm font-semibold text-muted-foreground">
                <button type="button" onClick={openCookieSettings} className="underline underline-offset-4 hover:text-foreground">
                  Preferencias de cookies
                </button>
                <Link to="/privacidad" className="underline underline-offset-4 hover:text-foreground">{t("privacy.link")}</Link>
                <Link to="/terminos" className="underline underline-offset-4 hover:text-foreground">{t("terms.link")}</Link>
              </div>
            </div>
            <Accordion type="single" collapsible className="faq-list">
              {getFaqs(t).map(([q, a]) => (
                <AccordionItem key={q} value={q} className="faq-item border-b border-border">
                  <AccordionTrigger className="py-4 text-left text-sm font-semibold hover:text-primary sm:text-base">{q}</AccordionTrigger>
                  <AccordionContent className="pb-4 text-sm leading-relaxed text-muted-foreground">{a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* SUGERENCIAS */}
        <section className="border-b border-border py-10 md:py-12">
          <div className="site-shell">
            <div className="suggestion-banner flex flex-col gap-6 rounded-2xl border border-border bg-card p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
              <div>
                <p className="eyebrow">{t("suggest.eyebrow")}</p>
                <h2 className="font-display mt-2 text-3xl sm:text-4xl">{t("suggest.title")}</h2>
                <p className="mt-2 text-sm text-muted-foreground">{t("suggest.description")}</p>
              </div>
              <SuggestionDialog trigger={<Button variant="brand" size="xl" className="shrink-0">{t("suggest.button")} <ArrowUpRight aria-hidden /></Button>} />
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="site-footer relative z-10">
        <div className="site-shell flex flex-col gap-5 py-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-5">
            <Logo />
            <span className="text-xs text-muted-foreground">{t("footer.tagline")}</span>
          </div>
          <nav aria-label={t("footer.links")} className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold">
            <Link to="/" hash="recursos" className="site-nav-link">{t("nav.resources")}</Link>
            <Link to="/" hash="preguntas" className="site-nav-link">{t("nav.faq")}</Link>
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" onClick={() => track("instagram_click")} className="site-nav-link">@turismoparands <ArrowUpRight className="inline size-3" aria-hidden /></a>
          </nav>
        </div>
        <div className="site-shell border-t border-border py-4 text-[11px] text-muted-foreground">
          {t("footer.copyright")}
        </div>
      </footer>
    </div>
  );
}
