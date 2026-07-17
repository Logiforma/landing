// Data-contract tests for the product catalog — the single source of truth
// for the products/pricing pages and the sitemap. These lock the shape so
// the planned per-product data split can't silently drop anything.
import { describe, expect, it } from "vitest";

import { products } from "@/data/products";

describe("product catalog", () => {
  it("contains the five products", () => {
    expect(products.map((p) => p.id).sort()).toEqual([
      "campus",
      "channelpilot",
      "forge",
      "nexus",
      "workforce",
    ]);
  });

  it("slugs are unique and routed under /products/", () => {
    const slugs = products.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) expect(slug).toMatch(/^\/products\/[a-z0-9-]+$/);
  });

  it("every product carries complete display copy", () => {
    for (const p of products) {
      expect(p.name.length, p.id).toBeGreaterThan(0);
      expect(p.tagline.length, p.id).toBeGreaterThan(0);
      expect(p.shortDesc.length, p.id).toBeGreaterThan(0);
      expect(p.longDesc.length, p.id).toBeGreaterThan(0);
      expect(p.highlights.length, p.id).toBeGreaterThan(0);
      expect(p.features.length, p.id).toBeGreaterThan(0);
      for (const f of p.features) {
        expect(f.title.length, p.id).toBeGreaterThan(0);
        expect(f.desc.length, p.id).toBeGreaterThan(0);
      }
    }
  });

  it("pricing plans are well-formed", () => {
    for (const p of products) {
      if (!p.pricing) continue;
      for (const plan of p.pricing.plans) {
        expect(plan.name.length, `${p.id}/${plan.name}`).toBeGreaterThan(0);
        expect(plan.unit.length, `${p.id}/${plan.name}`).toBeGreaterThan(0);
        // Each plan either has at least one numeric price or is
        // explicitly custom-priced (customLabel).
        const priced = Object.values(plan.prices).some((v) => typeof v === "number");
        expect(priced || Boolean(plan.customLabel), `${p.id}/${plan.name}`).toBe(true);
      }
    }
  });
});
