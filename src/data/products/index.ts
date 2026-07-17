// The product catalog — one file per product, aggregated here. The
// import path `@/data/products` is unchanged (directory index).
export * from "./types";

import { campus } from "./campus";
import { channelpilot } from "./channelpilot";
import { workforce } from "./workforce";
import { nexus } from "./nexus";
import { forge } from "./forge";

import type { ProductDetail } from "./types";

export const products: ProductDetail[] = [campus, channelpilot, workforce, nexus, forge];

export function getProductById(id: string): ProductDetail | undefined {
  return products.find((p) => p.id === id);
}

export const productSummaries = products.map((p) => ({
  id: p.id,
  slug: p.slug,
  eyebrow: p.eyebrow,
  name: p.name,
  tagline: p.tagline,
  shortDesc: p.shortDesc,
  highlights: p.highlights,
  accent: p.accent,
  accentSoft: p.accentSoft,
  glyph: p.glyph,
}));
