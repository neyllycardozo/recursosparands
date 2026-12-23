import { createFileRoute } from "@tanstack/react-router";
import { createCsrfMiddleware } from "@tanstack/react-start";

const APPS_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbzCCK9z7bsxiHepSXRa8qoBzBCQ35nfKyvxR2vCT58mP8kqywkuZcLPhLrQ4A5K4Xw/exec";
const MAX_BODY_LENGTH = 5_000;

type AppsScriptResult = {
  status?: unknown;
  message?: unknown;
};

const csrfMiddleware = createCsrfMiddleware();

export const Route = createFileRoute("/api/early-access")({
  server: {
    middleware: [csrfMiddleware],
    handlers: {
      POST: async ({ request }) => {
        const contentLength = Number(request.headers.get("content-length") ?? 0);
        if (contentLength > MAX_BODY_LENGTH) {
          return Response.json({ status: "error", message: "La solicitud es demasiado grande." }, { status: 413 });
        }

        let payload: unknown;
        try {
          const rawBody = await request.text();
          if (rawBody.length > MAX_BODY_LENGTH) {
            return Response.json({ status: "error", message: "La solicitud es demasiado grande." }, { status: 413 });
          }
          payload = JSON.parse(rawBody);
        } catch {
          return Response.json({ status: "error", message: "La solicitud no es válida." }, { status: 400 });
        }

        if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
          return Response.json({ status: "error", message: "La solicitud no es válida." }, { status: 400 });
        }

        const data = payload as Record<string, unknown>;
        const recurso = typeof data.recurso === "string" ? data.recurso.trim() : "";
        const correo = typeof data.correo === "string" ? data.correo.trim().toLowerCase() : "";
        const versionAviso = typeof data.versionAviso === "string" ? data.versionAviso : "";
        const website = typeof data.website === "string" ? data.website : "";

        // Rechaza el envío si el campo trampa está rellenado o tiene un tipo inesperado.
        if (
          (data.website !== undefined && typeof data.website !== "string") ||
          website.trim().length > 0
        ) {
          return Response.json({ status: "error", message: "La solicitud no es válida." }, { status: 400 });
        }

        if (
          !recurso ||
          recurso.length > 80 ||
          !correo ||
          correo.length > 254 ||
          !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo) ||
          data.consentimiento !== true ||
          !versionAviso ||
          versionAviso.length > 40
        ) {
          return Response.json({ status: "error", message: "Revisa los datos del formulario." }, { status: 400 });
        }

        try {
          const appsScriptResponse = await fetch(APPS_SCRIPT_URL, {
            method: "POST",
            headers: { "Content-Type": "text/plain;charset=utf-8" },
            body: JSON.stringify({
              recurso,
              correo,
              consentimiento: true,
              versionAviso,
              website,
            }),
            redirect: "follow",
          });

          const responseText = await appsScriptResponse.text();
          let result: AppsScriptResult;
          try {
            result = JSON.parse(responseText) as AppsScriptResult;
          } catch {
            console.error("Apps Script devolvió una respuesta no JSON.");
            return Response.json(
              { status: "error", message: "Google Sheets no pudo confirmar el registro." },
              { status: 502 },
            );
          }

          if (result.status === "created" || result.status === "duplicate") {
            return Response.json({ status: result.status });
          }

          console.error("Apps Script no aceptó el registro.", result.message);
          return Response.json(
            { status: "error", message: "Google Sheets no pudo guardar el registro." },
            { status: 502 },
          );
        } catch (error) {
          console.error("No se pudo contactar con Apps Script.", error);
          return Response.json(
            { status: "error", message: "No se pudo contactar con Google Sheets." },
            { status: 502 },
          );
        }
      },
    },
  },
});
