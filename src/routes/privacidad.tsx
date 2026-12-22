import { createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { openCookieSettings } from "@/components/site/CookieBanner";
import { PRIVACY_NOTICE_VERSION } from "@/lib/apps-script";

export const Route = createFileRoute("/privacidad")({
  head: () => ({
    meta: [
      { title: "Política de privacidad · Recursos para NDs" },
      { name: "description", content: "Cómo Recursos para NDs recopila y utiliza los datos de la lista de espera y las sugerencias." },
      { property: "og:title", content: "Política de privacidad · Recursos para NDs" },
      { property: "og:description", content: "Información sobre el tratamiento de datos en Recursos para NDs." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => (
    <article className="mx-auto max-w-3xl space-y-5 px-5 py-16 text-base leading-relaxed text-foreground">
      <p className="eyebrow">Recursos para NDs</p>
      <h1 className="font-display text-4xl sm:text-5xl">Política de privacidad</h1>
      <p className="text-sm text-muted-foreground">
        Última actualización: 22 de diciembre de 2026 · Versión {PRIVACY_NOTICE_VERSION}
      </p>

      <section className="space-y-2">
        <h2 className="text-xl font-bold">1. Quién gestiona los datos</h2>
        <p>
          Recursos para NDs es un proyecto gestionado desde Colombia. La persona titular del
          proyecto decide para qué se utilizan los datos y gestiona las solicitudes relacionadas
          con ellos. Para consultas, solicitudes de acceso o eliminación, puedes escribir a{" "}
          <a href="https://www.instagram.com/turismoparands/" target="_blank" rel="noopener noreferrer" className="font-semibold">@turismoparands</a>{" "}
          en Instagram.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-bold">2. Qué datos recopilamos y para qué</h2>
        <p>
          <strong>Lista de acceso anticipado:</strong> cuando solicitas novedades sobre un recurso,
          recopilamos tu correo electrónico, el nombre del recurso que elegiste, la fecha y hora
          en que recibimos el formulario, la confirmación de que marcaste la casilla de
          autorización y la versión de esta política que se mostró en ese momento. Utilizamos
          estos datos para gestionar tu solicitud y comunicar novedades relacionadas con ese
          recurso.
        </p>
        <p>
          <strong>Sugerencias:</strong> si envías una idea, guardamos el texto, la fecha y hora
          de recepción y, si decides proporcionarlo, tu correo. Si marcas la casilla de contacto,
          también registramos esa autorización y la versión de esta política correspondiente.
        </p>
        <p>
          No solicitamos datos de salud ni datos de tarjetas. Evita incluir información personal
          sensible en el texto de una sugerencia.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-bold">3. Dónde se guardan los datos</h2>
        <p>
          Los formularios se reciben mediante Google Apps Script y las inscripciones y sugerencias
          se almacenan en una hoja de cálculo de Google Sheets administrada por la persona titular
          del proyecto. Google presta los servicios técnicos necesarios para recibir y almacenar
          esa información. El acceso al documento debe mantenerse limitado a la persona titular
          y a colaboradores autorizados.
        </p>
        <p>
          El sitio también utiliza Supabase para registrar determinados clics y eventos de
          navegación sin incluir el correo electrónico en esos registros. Para medir visitas y
          eventos publicitarios puede utilizarse Meta Pixel. En las ubicaciones donde se solicita
          consentimiento, Meta Pixel se activa únicamente después de aceptar; puedes cambiar tu
          elección desde las preferencias de cookies.
        </p>
        <p>
          Google, Cloudflare, Supabase y Meta pueden tratar información técnica en los países
          donde operan sus servicios, de acuerdo con sus respectivas condiciones y políticas de
          privacidad.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-bold">4. Correos y comunicaciones</h2>
        <p>
          Al inscribirte autorizas el uso de tu correo para recibir novedades sobre el recurso
          que seleccionaste. El formulario actualmente muestra una confirmación en pantalla, pero
          no envía un correo automático de confirmación. Si se envían comunicaciones posteriores,
          estarán relacionadas con la finalidad indicada y podrás solicitar que dejemos de
          contactarte.
        </p>
        <p>
          En las sugerencias, el correo es opcional. Solo lo utilizaremos para responder o dar
          seguimiento a esa sugerencia cuando hayas marcado expresamente la casilla de contacto.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-bold">5. Conservación y eliminación</h2>
        <p>
          Conservamos los datos mientras sean necesarios para gestionar el recurso o la sugerencia
          correspondiente. La persona titular del proyecto revisará periódicamente la información
          y la eliminará cuando ya no sea necesaria para esa finalidad o cuando la persona interesada
          solicite su eliminación, salvo que exista una razón legal para conservarla.
        </p>
        <p>
          Puedes solicitar acceso, corrección, actualización, eliminación o retirar tu autorización
          escribiendo a{" "}
          <a href="https://www.instagram.com/turismoparands/" target="_blank" rel="noopener noreferrer" className="font-semibold">@turismoparands</a>{" "}
          en Instagram. La retirada de la autorización no afecta el tratamiento realizado antes de
          recibir la solicitud.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-bold">6. Seguridad</h2>
        <p>
          La persona titular del proyecto administra el acceso a la hoja de cálculo y a las
          herramientas utilizadas para gestionar los formularios. Ningún sistema de transmisión
          o almacenamiento en internet puede garantizar seguridad absoluta, pero el acceso debe
          limitarse a las personas que necesitan gestionar el proyecto.
        </p>
      </section>

      <div className="border-t border-border pt-5">
        <Button type="button" variant="sun" onClick={openCookieSettings}>
          Preferencias de cookies
        </Button>
      </div>
    </article>
  ),
});
