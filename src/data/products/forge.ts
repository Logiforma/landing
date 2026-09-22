import type { ProductDetail } from "./types";

export const forge: ProductDetail = {
    id: "forge",
    slug: "/products/forge",
    eyebrow: "Bespoke Solutions",
    name: "Forge",
    accent: "#e11d48",
    accentSoft: "#ffe4e6",
    glyph: "Fg",
    formerly: "Custom-built products, operated on our cloud",
    tagline: "Your product, your business meets with our engineers, our cloud.",
    shortDesc:
      "When an off-the-shelf product isn't enough, Forge tailors the Logiforma platform to your exact workflow — a bespoke solution we design, build, host and operate for you.",
    longDesc:
      "Forge is our bespoke engagement. We take the same platform, infrastructure and AI that power Campus, ChannelPilot, Workforce and Nexus, and shape them around a need that's uniquely yours. You get a custom-built product — designed with your team, engineered by ours and operated on our secure cloud — without standing up an engineering org or managing infrastructure of your own.",
    highlights: [
      "Tailored to your exact workflow",
      "Built, hosted & operated by us",
      "Runs on the Logiforma cloud",
      "Dedicated solution team",
    ],
    features: [
      {
        title: "Discovery & scoping",
        desc: "We map your workflow, data and integrations to define exactly what to build.",
      },
      {
        title: "Bespoke product design",
        desc: "Custom data models, screens and logic shaped around how your team actually works.",
      },
      {
        title: "Built on a proven platform",
        desc: "Reuse the battle-tested foundation behind every Logiforma product — no starting from zero.",
      },
      {
        title: "Integrations & migration",
        desc: "Connect to your ERP, CRM and legacy systems, and bring your existing data across.",
      },
      {
        title: "Managed cloud hosting",
        desc: "We host, monitor and scale your solution on our secure, SLA-backed infrastructure.",
      },
      {
        title: "AI where it fits",
        desc: "Fold in AI copilots, automation and insights tailored to your specific use case.",
      },
      {
        title: "Security & compliance",
        desc: "GDPR & DPDP-aligned, encrypted end to end, with access controls and audit trails.",
      },
      {
        title: "Evolves with you",
        desc: "A dedicated team keeps iterating on the product as your needs change.",
      },
    ],
    useCases: [
      {
        title: "Unique operations",
        desc: "Workflows no packaged product covers — modelled and built exactly to fit.",
      },
      {
        title: "Consolidating tools",
        desc: "Replace a tangle of spreadsheets and point tools with one bespoke platform.",
      },
      {
        title: "Enterprises & groups",
        desc: "Standardize a custom process across teams, regions or business units.",
      },
    ],
    metrics: [
      { value: "1:1", label: "Built around your workflow" },
      { value: "Fully", label: "Managed & hosted" },
      { value: "Yours", label: "Bespoke by design" },
    ],
    pricing: {
      intro:
        "Every Forge engagement is scoped to what you need — so pricing is bespoke too. Tell us about your workflow and we'll put together a tailored proposal.",
      plans: [
        {
          name: "Bespoke",
          description:
            "A custom-built solution designed, engineered and operated for you on the Logiforma cloud.",
          prices: { monthly: null, quarterly: null, yearly: null },
          unit: "scoped to your project",
          features: [
            "Discovery & solution design",
            "Custom product built on our platform",
            "Integrations & data migration",
            "Managed hosting on our cloud",
            "Optional AI copilots & automation",
            "Dedicated solution team & SLA",
          ],
          highlighted: true,
          badge: "Custom",
          ctaLabel: "Get in touch",
          customLabel: "Get in touch",
        },
      ],
      footnote:
        "Typical engagements combine a one-time build with an ongoing hosting & support subscription. We'll break it down clearly in your proposal.",
    },
  };
