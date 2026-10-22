import { solutions } from "@/lib/site";

export type Product = (typeof solutions)[number];
export type ProductId = Product["id"];

/** The chosen product leads; the other two follow in a fixed order. */
const orders: Record<ProductId | "default", readonly ProductId[]> = {
  default: ["adtech", "enterprise-ai", "communication"],
  "enterprise-ai": ["enterprise-ai", "communication", "adtech"],
  communication: ["communication", "enterprise-ai", "adtech"],
  adtech: ["adtech", "enterprise-ai", "communication"],
};

export function isProductId(value: string): value is ProductId {
  return solutions.some((s) => s.id === value);
}

export function orderedProducts(selected: ProductId | null): Product[] {
  return orders[selected ?? "default"].map(
    (id) => solutions.find((s) => s.id === id)!,
  );
}
