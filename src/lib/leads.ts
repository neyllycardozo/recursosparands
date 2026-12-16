import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";

export const emailSchema = z.string().trim().email("Escribe un correo válido").max(254);

export const waitlistSchema = z.object({
  email: emailSchema,
  productSlug: z.string().min(1).max(80),
  consent: z.literal(true, { errorMap: () => ({ message: "Necesitamos tu permiso para escribirte" }) }),
});

export async function joinWaitlist(input: z.infer<typeof waitlistSchema>) {
  const data = waitlistSchema.parse(input);
  const { error } = await supabase.from("waitlist_signups").insert({
    email: data.email.toLowerCase(),
    product_slug: data.productSlug,
    consent: true,
  });
  // 23505 = ya estaba registrado para este producto: lo tratamos como éxito.
  if (error && error.code !== "23505") throw error;
  return { alreadyJoined: error?.code === "23505" };
}

export const suggestionSchema = z
  .object({
    message: z.string().trim().min(5, "Cuéntanos un poco más (mínimo 5 caracteres)").max(1000),
    email: z.union([emailSchema, z.literal("")]),
    consent: z.boolean(),
  })
  .refine((d) => !d.email || d.consent, { message: "Marca la casilla si quieres que te escribamos", path: ["consent"] });

export async function sendSuggestion(input: z.infer<typeof suggestionSchema>) {
  const d = suggestionSchema.parse(input);
  const { error } = await supabase.from("suggestions").insert({
    message: d.message,
    email: d.email ? d.email.toLowerCase() : null,
    consent: !!d.email && d.consent,
  });
  if (error) throw error;
}

/** Registra clics en botones clave (sin datos personales). No bloquea la UI. */
export function track(eventName: string, target?: string) {
  void supabase
    .from("click_events")
    .insert({ event_name: eventName.slice(0, 60), target: target?.slice(0, 120) ?? null })
    .then(() => undefined);
}
