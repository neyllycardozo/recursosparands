import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight, Clock3, Compass, Instagram, Lightbulb, SlidersHorizontal, Sparkles } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ProductCard } from "@/components/site/ProductCard";
import { NeedFinder } from "@/components/site/NeedFinder";
import { SuggestionDialog } from "@/components/site/SuggestionDialog";
import { ResourceAdvisor } from "@/components/site/ResourceAdvisor";
import { Logo } from "@/components/site/SiteHeader";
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

const faqs: [string, string][] = [
  ["¿Qué es Recursos para NDs?", "Una tienda de recursos digitales derivada de Turismo para NDs, con herramientas prácticas para situaciones cotidianas: organización, energía, necesidades sensoriales, rutinas y viajes."],
  ["¿Necesito un diagnóstico para utilizar los recursos?", "No. Son para cualquier persona a la que le sirvan, tenga diagnóstico, sospecha o simplemente sienta que las herramientas tradicionales no le funcionan."],
  ["¿Los productos son físicos o digitales?", "Todos son digitales. Cada ficha indica si el recurso es descargable, imprimible o editable."],
  ["¿Puedo utilizar los recursos desde mi celular?", "Sí. Todos los archivos se pueden abrir y leer desde el celular, y en los recursos donde la ficha lo indique incluiremos además una versión diseñada específicamente para pantalla móvil (con formato vertical y letra cómoda) junto al PDF imprimible."],
  ["¿Cómo recibiré mi compra?", "Las compras se harán a través de Hotmart. Por ahora no hay ventas abiertas: cuando un recurso esté disponible, recibirás el acceso por Hotmart y su ficha explicará en qué formato se entrega."],
  ["¿Los recursos sustituyen la atención profesional?", "No. Son herramientas de apoyo para el día a día y no reemplazan diagnóstico, terapia ni atención médica o psicológica."],
  ["¿Cómo puedo sugerir una nueva herramienta?", "Usa el botón “Sugerir una idea” en esta página. Leemos todas las propuestas."],
];


const bulbPositions = [
  ["3%", "2.5%", 13, -14, 0.28], ["23%", "5%", 12, 12, 0.3], ["56%", "3.5%", 15, -8, 0.36],
  ["83%", "4%", 12, 18, 0.28], ["97%", "6%", 15, -12, 0.34], ["14%", "9%", 10, 8, 0.24],
  ["37%", "12%", 13, -18, 0.3], ["70%", "10%", 11, 14, 0.28], ["91%", "14%", 14, -6, 0.34],
  ["5%", "21%", 14, 10, 0.3], ["28%", "19%", 11, -16, 0.25], ["51%", "23%", 13, 7, 0.3],
  ["76%", "20%", 12, -10, 0.27], ["95%", "26%", 14, 16, 0.34], ["17%", "31%", 12, -12, 0.28],
  ["43%", "34%", 15, 8, 0.32], ["64%", "30%", 10, 18, 0.26], ["87%", "36%", 13, -8, 0.3],
  ["7%", "42%", 11, 13, 0.27], ["31%", "45%", 14, -11, 0.32], ["55%", "43%", 11, 10, 0.25],
  ["79%", "48%", 15, -15, 0.34], ["97%", "46%", 11, 6, 0.26], ["19%", "54%", 13, 17, 0.3],
  ["46%", "58%", 12, -8, 0.28], ["69%", "55%", 14, 12, 0.31], ["90%", "61%", 10, -14, 0.25],
  ["4%", "66%", 14, -5, 0.3], ["27%", "70%", 11, 15, 0.26], ["57%", "73%", 15, -12, 0.32],
  ["82%", "69%", 12, 9, 0.28], ["96%", "77%", 14, -18, 0.31], ["13%", "82%", 10, 8, 0.24],
  ["39%", "85%", 13, -10, 0.28], ["63%", "89%", 11, 17, 0.26], ["88%", "86%", 15, -7, 0.32],
  ["22%", "94%", 12, 11, 0.28], ["75%", "96%", 13, -13, 0.3],
] as const;

function BackgroundBulbs() {
  return (
    <div className="page-bulbs pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
      {bulbPositions.map(([left, top, size, rotation, opacity], index) => (
        <Lightbulb
          key={index}
          className="page-bulb absolute"
          style={{
            left,
            top,
            width: size,
            height: size,
            transform: `rotate(${rotation}deg)`,
            opacity,
          }}
          strokeWidth={1.55}
        />
      ))}
    </div>
  );
}

function Index() {
  return (
    <div className="site-page relative isolate">
      <BackgroundBulbs />
      <header className="site-header sticky top-0 z-40 border-b border-border backdrop-blur">
        <div className="site-shell flex min-h-16 items-center justify-between gap-4 py-2">
          <Logo />
          <nav aria-label="Principal" className="hidden items-center gap-8 text-sm font-semibold md:flex">
            <Link to="/" hash="recursos" className="site-nav-link">Recursos</Link>
            <Link to="/" hash="sobre" className="site-nav-link">Sobre el proyecto</Link>
            <Link to="/" hash="preguntas" className="site-nav-link">Preguntas frecuentes</Link>
          </nav>
          <SuggestionDialog trigger={<Button variant="soft" size="lg">Sugerir una idea <ArrowUpRight aria-hidden /></Button>} />
        </div>
      </header>

      <main className="relative z-10">
        {/* HERO */}
        <section className="border-b border-border">
          <div className="site-shell grid items-center gap-10 py-12 md:grid-cols-[minmax(0,1.12fr)_minmax(300px,0.88fr)] md:gap-12 md:py-16 lg:py-20">
            <div className="min-w-0">
              <p className="eyebrow">¡Hola, cerebro diferente!</p>
              <h1 className="font-display mt-4 max-w-3xl text-5xl text-foreground sm:text-6xl lg:text-[4.25rem]">
                Herramientas para una vida que funcione <span className="text-cool-highlight">contigo</span>, no contra ti.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                Recursos prácticos para organizarte, cuidar tu energía y hacer las cosas a tu manera. Diseñados pensando en las distintas formas de experimentar el mundo.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link to="/" hash="recursos" onClick={() => track("hero_explore")} className={buttonVariants({ variant: "line", size: "xl" })}>
                  Explorar recursos <ArrowDown aria-hidden />
                </Link>
                <NeedFinder trigger={<Button variant="soft" size="xl"><Compass aria-hidden /> Descubrir qué necesito</Button>} />
              </div>
            </div>
            <div className="hero-illustration relative mx-auto w-full max-w-[470px] overflow-hidden rounded-3xl border border-border bg-card p-7 sm:p-8">
              <div aria-hidden className="absolute inset-10 rounded-full border border-border" />
              <div aria-hidden className="absolute inset-16 rounded-full bg-accent/60" />
              <img src="/assets/avatar-transparent.png" alt="" aria-hidden className="relative mx-auto h-auto w-56 sm:w-72" />
              <span className="eyebrow absolute bottom-5 left-5 rounded-md border border-border bg-background/90 px-3 py-1.5">A tu manera</span>
            </div>
          </div>
        </section>

        {/* VALOR */}
        <section className="border-b border-border py-14 md:py-16">
          <div className="site-shell">
            <div className="grid gap-5 md:grid-cols-2 md:items-end">
              <div>
                <p className="eyebrow">Menos exigencias, más apoyo</p>
                <h2 className="font-display mt-3 max-w-2xl text-4xl sm:text-5xl">No necesitas otra lista de cosas que deberías hacer.</h2>
              </div>
              <p className="max-w-lg text-base leading-relaxed text-muted-foreground md:justify-self-end">
                Estos recursos buscan facilitar tareas específicas con herramientas visuales, instrucciones claras y opciones flexibles. Tú decides qué usar.
              </p>
            </div>
            <div className="mt-8 grid gap-3 md:grid-cols-3">
              {[
                { t: "Para la vida cotidiana", d: "Recursos centrados en situaciones reales.", Icon: Sparkles },
                { t: "Flexibles", d: "Usa únicamente las herramientas que te sirvan.", Icon: SlidersHorizontal },
                { t: "A tu ritmo", d: "Sin obligación de completar todo ni seguir una rutina perfecta.", Icon: Clock3 },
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
            <p className="eyebrow">Herramientas digitales</p>
            <h2 id="prod-title" className="font-display mt-3 text-4xl sm:text-5xl">Recursos para la vida real</h2>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-muted-foreground">
              Herramientas digitales para situaciones concretas, sin fórmulas mágicas ni exigencias imposibles.
            </p>
            <p className="mt-3 inline-flex rounded-full border border-border bg-accent px-3 py-1.5 text-xs font-semibold text-primary">
              Próximos lanzamientos · Acceso anticipado sin costo ni compromiso
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((p) => <ProductCard key={p.slug} product={p} />)}
            </div>
          </div>
        </section>

        {/* ORIENTACIÓN */}
        <ResourceAdvisor />

        {/* SOBRE EL PROYECTO */}
        <section id="sobre" className="scroll-mt-20 border-b border-border py-14 md:py-16" aria-labelledby="about-title">
          <div className="site-shell grid items-center gap-8 md:grid-cols-[0.72fr_1.28fr] md:gap-12">
            <div className="about-logo-card grid min-h-64 place-items-center rounded-2xl border border-border p-8">
              <img src="/assets/turismo-logo-transparent.png" alt="Turismo para NDs, el proyecto de origen" loading="lazy" className="block h-36 w-auto max-w-full object-contain sm:h-44" />
            </div>
            <div>
              <p className="eyebrow">Detrás de Recursos para NDs</p>
              <h2 id="about-title" className="font-display mt-3 max-w-2xl text-4xl sm:text-5xl">Un proyecto que nace de Turismo para NDs</h2>
              <div className="mt-5 max-w-3xl space-y-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                <p>Recursos para NDs surge de Turismo para NDs, un proyecto de divulgación sobre neurodivergencia y accesibilidad que busca explorar formas de hacer que las experiencias cotidianas sean más accesibles.</p>
                <p>Esta nueva etapa amplía esa idea con recursos prácticos relacionados con la organización, la energía, las necesidades sensoriales y otras situaciones de la vida diaria.</p>
                <p>El objetivo es desarrollar herramientas que partan de necesidades reales y seguir explorando qué recursos pueden resultar útiles para la comunidad.</p>
              </div>
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" onClick={() => track("instagram_click")}
                className={cn(buttonVariants({ variant: "line", size: "lg" }), "mt-5")}>
                Seguir a @turismoparands <ArrowUpRight aria-hidden />
              </a>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="preguntas" className="scroll-mt-20 border-b border-border py-14 md:py-16" aria-labelledby="faq-title">
          <div className="site-shell grid gap-8 md:grid-cols-[0.62fr_1.38fr] md:gap-12">
            <div>
              <p className="eyebrow">Antes de empezar</p>
              <h2 id="faq-title" className="font-display mt-3 text-4xl sm:text-5xl">Preguntas frecuentes</h2>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
                Formatos, acceso y a quién van dirigidas estas herramientas.
              </p>
              <div className="mt-6 flex flex-col items-start gap-3 text-sm font-semibold text-muted-foreground">
                <button type="button" onClick={openCookieSettings} className="underline underline-offset-4 hover:text-foreground">
                  Preferencias de cookies
                </button>
                <Link to="/privacidad" className="underline underline-offset-4 hover:text-foreground">Política de privacidad</Link>
                <Link to="/terminos" className="underline underline-offset-4 hover:text-foreground">Términos</Link>
              </div>
            </div>
            <Accordion type="single" collapsible className="faq-list">
              {faqs.map(([q, a]) => (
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
                <p className="eyebrow">Tus ideas cuentan</p>
                <h2 className="font-display mt-2 text-3xl sm:text-4xl">¿Qué te gustaría que fuera más fácil?</h2>
                <p className="mt-2 text-sm text-muted-foreground">Cuéntanos qué situaciones cotidianas te cuestan: tus ideas deciden qué creamos.</p>
              </div>
              <SuggestionDialog trigger={<Button variant="brand" size="xl" className="shrink-0">Sugerir una idea <ArrowUpRight aria-hidden /></Button>} />
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="site-footer relative z-10">
        <div className="site-shell flex flex-col gap-5 py-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-5">
            <Logo />
            <span className="text-xs text-muted-foreground">Herramientas para hacer las cosas a tu manera.</span>
          </div>
          <nav aria-label="Enlaces del pie de página" className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold">
            <Link to="/" hash="recursos" className="site-nav-link">Recursos</Link>
            <Link to="/" hash="preguntas" className="site-nav-link">Preguntas frecuentes</Link>
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" onClick={() => track("instagram_click")} className="site-nav-link">@turismoparands <ArrowUpRight className="inline size-3" aria-hidden /></a>
          </nav>
        </div>
        <div className="site-shell border-t border-border py-4 text-[11px] text-muted-foreground">
          © 2026 Recursos para NDs · Un proyecto de Turismo para NDs
        </div>
      </footer>
    </div>
  );
}
