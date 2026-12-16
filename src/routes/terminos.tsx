import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/terminos")({
  head: () => ({
    meta: [
      { title: "Términos y condiciones · Recursos para NDs" },
      { name: "description", content: "Condiciones de uso de Recursos para NDs durante la etapa de prelanzamiento." },
      { property: "og:title", content: "Términos y condiciones · Recursos para NDs" },
      { property: "og:description", content: "Condiciones de uso durante la etapa de prelanzamiento." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => (
    <article className="mx-auto max-w-3xl space-y-4 px-5 py-16 text-lg">
      <p className="rounded-xl bg-accent p-4 text-sm font-semibold">Borrador provisional: los términos definitivos y la política de compra y reembolsos se publicarán antes de abrir ventas.</p>
      <h1 className="font-display text-5xl">Términos y condiciones</h1>
      <p>Por ahora este sitio está en etapa de prelanzamiento: no se venden productos ni se realizan cobros.</p>
      <p>Los recursos se están preparando para el lanzamiento. Anotarte para recibir acceso anticipado es gratuito y no implica una compra. Los precios de lanzamiento se muestran en cada ficha.</p>
      <p>Los recursos son herramientas de apoyo y no sustituyen diagnóstico, terapia ni atención profesional.</p>
    </article>
  ),
});
