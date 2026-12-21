import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";

export const emailSchema = z.string().trim().email("Escribe un correo válido").max(254);

export const waitlistSchema = z.object({
  email: emailSchema,
  productSlug: z.string().min(1).max(80),
  consent: z.literal(true, { errorMap: () => ({ message: "Necesitamos tu permiso para escribirte" }) }),
});

export const suggestionSchema = z
  .object({
    message: z.string().trim().min(5, "Cuéntanos un poco más (mínimo 5 caracteres)").max(1000),
    email: z.union([emailSchema, z.literal("")]),
    consent: z.boolean(),
  })
  .refine((d) => !d.email || d.consent, { message: "Marca la casilla si quieres que te escribamos", path: ["consent"] });

/**
 * Registra interacciones anónimas de la web. No guarda correos ni el contenido
 * de formularios; las inscripciones y sugerencias se envían por separado a Sheets.
 */
export function track(eventName: string, target?: string): void {
  try {
    void supabase
      .from("click_events")
      .insert({
        event_name: eventName.slice(0, 60),
        target: target?.slice(0, 120) ?? null,
      })
      .then(({ error }) => {
        if (error) console.warn("[Analytics] No se pudo registrar el clic", error);
      })
      .catch((error: unknown) => {
        console.warn("[Analytics] No se pudo registrar el clic", error);
      });
  } catch (error) {
    console.warn("[Analytics] No se pudo registrar el clic", error);
  }
}
