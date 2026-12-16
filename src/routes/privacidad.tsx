import { createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { openCookieSettings } from "@/components/site/CookieBanner";

export const Route = createFileRoute("/privacidad")({
  head: () => ({
    meta: [
      { title: "Política de privacidad · Recursos para NDs" },
      { name: "description", content: "Cómo Recursos para NDs trata los correos de la lista de espera y las sugerencias." },
      { property: "og:title", content: "Política de privacidad · Recursos para NDs" },
      { property: "og:description", content: "Cómo tratamos tus datos en Recursos para NDs." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => (
    <article className="mx-auto max-w-3xl space-y-4 px-5 py-16 text-lg">
      <h1 className="font-display text-5xl">Política de privacidad</h1>
      <p>Solo guardamos el correo que nos das con tu permiso, junto con el recurso que te interesó, para avisarte de novedades sobre ese recurso.</p>
      <p>Si envías una sugerencia, guardamos el texto y, de forma opcional, tu correo.</p>
      <p>También registramos clics anónimos en algunos botones para saber qué recursos interesan más. No incluyen datos personales.</p>
      <p>
        Para medir las visitas y las anotaciones a la lista de espera usamos el pixel de Meta
        (Facebook). Cuando está activo, Meta recibe qué página visitaste, la hora, el tipo de
        dispositivo y navegador, y un identificador de cookie. Lo usamos para medir el sitio y
        mejorar nuestros anuncios. No le damos tu correo ni datos de salud.
      </p>
      <p>
        En los países donde la ley lo exige, esa medición solo empieza si la aceptas en el aviso
        que aparece al entrar. Puedes rechazarla y cambiar de idea cuando quieras con el botón de
        abajo.
      </p>
      <p>No pedimos ni guardamos datos de salud ni datos de tarjetas. No vendemos ni compartimos tu correo.</p>
      <p>Para pedir que borremos tus datos, escríbenos por mensaje directo a @turismoparands en Instagram.</p>
      <div className="pt-2">
        <Button type="button" variant="sun" onClick={openCookieSettings}>
          Preferencias de cookies
        </Button>
      </div>
    </article>
  ),
});
