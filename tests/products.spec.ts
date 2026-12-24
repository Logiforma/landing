// Data-contract tests for the product catalog — the single source of truth
// for the products/pricing pages and the sitemap. These lock the shape so
// the planned per-product data split can't silently drop anything.
// @vitest-environment jsdom
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { mount } from "@vue/test-utils";
import Ecosphere from "vue-ecosphere";

import { products } from "@/data/products";
import { signupUrl } from "@/data/links";
import router from "@/router";
import ProductHero from "@/components/product/ProductHero.vue";
import PlanCard from "@/components/product/PlanCard.vue";

beforeAll(() => {
  window.scrollTo = () => {};
});

afterEach(() => {
  document.body.innerHTML = "";
});

function mountWith(component: object, props: object) {
  return mount(component, { props, global: { plugins: [router, Ecosphere] } });
}

function button(wrapper: ReturnType<typeof mountWith>, label: string) {
  const found = wrapper.findAll("a, button").find((el) => el.text().trim() === label);
  expect(found, label).toBeTruthy();
  return found!;
}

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

  it("only Forge offers a project sign-up", () => {
    expect(products.filter((p) => p.signup).map((p) => [p.id, p.signup])).toEqual([["forge", "forge"]]);
  });
});

describe("product hero", () => {
  const forge = products.find((p) => p.id === "forge")!;
  const campus = products.find((p) => p.id === "campus")!;

  it("Forge leads with Start a project and keeps Get a demo secondary", () => {
    const hero = mountWith(ProductHero, { product: forge });
    const start = button(hero, "Start a project");
    expect(start.attributes("href")).toBe(signupUrl("forge"));
    expect(start.classes()).toContain("btn--primary");
    const demo = button(hero, "Get a demo");
    expect(demo.classes()).toContain("btn--secondary");
    expect(demo.classes()).not.toContain("btn--primary");
  });

  it("Campus is unchanged", () => {
    const hero = mountWith(ProductHero, { product: campus });
    expect(button(hero, "Get a demo").classes()).toContain("btn--primary");
    expect(hero.text()).not.toContain("Start a project");
  });
});

describe("plan card", () => {
  const forgePlan = products.find((p) => p.id === "forge")!.pricing!.plans[0]!;
  const campusPlan = products.find((p) => p.id === "campus")!.pricing!.plans[0]!;

  it("Forge's plan starts a project", () => {
    const card = mountWith(PlanCard, { plan: forgePlan, cycle: "monthly", suffix: "/mo", signup: "forge" });
    expect(button(card, "Start a project").attributes("href")).toBe(signupUrl("forge"));
  });

  it("other plans still link to contact", () => {
    const card = mountWith(PlanCard, { plan: campusPlan, cycle: "monthly", suffix: "/mo" });
    expect(card.text()).not.toContain("Start a project");
    expect(card.find("a[href='/contact']").exists()).toBe(true);
  });
});
