import { describe, expect, it } from "vitest";
import { advisorInputSchema, parseRecommendationPayload } from "@/lib/resource-advisor";

describe("Resource advisor", () => {
  it("accepts a real situation within the 600 character limit", () => {
    expect(advisorInputSchema.safeParse({ situation: "Tengo muchas tareas y no logro empezar" }).success).toBe(true);
    expect(advisorInputSchema.safeParse({ situation: "x".repeat(601) }).success).toBe(false);
  });

  it("keeps only recommendations that exist in the catalog", () => {
    const result = parseRecommendationPayload(JSON.stringify({ recommendations: [
      { slug: "destraba-el-dia", reason: "Ayuda a dividir las tareas en pasos pequeños." },
      { slug: "recurso-inventado", reason: "No pertenece al catálogo." },
    ] }));
    expect(result.map((item) => item.slug)).toEqual(["destraba-el-dia"]);
  });

  it("rejects a response containing only unknown resources", () => {
    expect(() => parseRecommendationPayload(JSON.stringify({ recommendations: [
      { slug: "recurso-inventado", reason: "No pertenece al catálogo." },
    ] }))).toThrow("catálogo");
  });
});
