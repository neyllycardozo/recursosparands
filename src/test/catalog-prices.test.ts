import { describe, expect, it } from "vitest";
import { getProduct } from "@/data/catalog";

describe("approved USD launch prices", () => {
  it.each([
    ["destraba-el-dia", 9, 5],
    ["bateria-social", 9, 5],
    ["rutinas-sin-rigidez", 11, 6],
    ["mi-manual-de-instrucciones", 11, 6],
    ["kit-antisobrecarga", 13, 7],
    ["viajar-a-mi-manera", 15, 9],
  ])("%s has the approved regular and launch prices", (slug, regular, launch) => {
    const product = getProduct(String(slug));
    expect(product).toBeDefined();
    expect(product?.currency).toBe("USD");
    expect(product?.regularPrice).toBe(regular);
    expect(product?.price).toBe(launch);
    expect(product?.status).not.toBe("available");
  });
});