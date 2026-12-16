import { z } from "zod";
import { getProduct } from "@/data/catalog";

export const advisorInputSchema = z.object({
  situation: z.string().trim().min(10, "Cuéntanos un poco más para poder orientarte").max(600, "Usa como máximo 600 caracteres"),
});

const recommendationSchema = z.object({
  slug: z.string(),
  reason: z.string().trim().min(1).max(320),
}).strict();

const recommendationPayloadSchema = z.object({
  recommendations: z.array(recommendationSchema).min(1).max(3),
}).strict();

export type ResourceRecommendation = z.infer<typeof recommendationSchema>;

/** Acepta únicamente productos presentes en el catálogo, aunque el modelo invente otro slug. */
export function parseRecommendationPayload(text: string): ResourceRecommendation[] {
  const raw: unknown = JSON.parse(text);
  const parsed = recommendationPayloadSchema.parse(raw);
  const recommendations = parsed.recommendations.filter((item) => Boolean(getProduct(item.slug)));
  if (recommendations.length === 0) throw new Error("La respuesta no contiene recursos del catálogo");
  return recommendations;
}
