import { z } from "zod";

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
