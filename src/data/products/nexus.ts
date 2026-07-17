import type { ProductDetail } from "./types";

export const nexus: ProductDetail = {
    id: "nexus",
    slug: "/products/nexus",
    eyebrow: "Data Infrastructure",
    name: "Nexus",
    accent: "#7c3aed",
    accentSoft: "#ede9fe",
    glyph: "Nx",
    formerly: "formerly Core Data Platform",
    tagline: "The connective tissue of your enterprise data.",
    shortDesc:
      "A single, governed source of truth for customers, products, inventory and partners — feeding clean, real-time data into every product, dashboard and integration.",
    longDesc:
      "Nexus is the foundation every other Logiforma product runs on — and it can run yours too. It consolidates information from disparate systems into one governed, observable, analytics-ready layer, so every team works from the same trusted numbers.",
    highlights: [
      "Master data, done right",
      "Streaming + batch pipelines",
      "Built-in governance & lineage",
      "Open APIs for everyone",
    ],
    features: [
      {
        title: "Master data management",
        desc: "Unified records across customers, products, partners and locations.",
      },
      {
        title: "ETL & event pipelines",
        desc: "Reliable batch and streaming pipelines with retries and monitoring.",
      },
      {
        title: "Inventory funnel",
        desc: "Track total, allocated, reserved and released stock with precision.",
      },
      {
        title: "Governance & lineage",
        desc: "Know where every value came from, and who can change it.",
      },
      {
        title: "Analytics-ready datasets",
        desc: "Curated marts that power dashboards, ML and reporting.",
      },
      {
        title: "Open APIs",
        desc: "Programmatic access for internal tools and partner integrations.",
      },
      {
        title: "Data quality",
        desc: "Validation, deduplication and quality scoring built into every pipeline.",
      },
      {
        title: "Real-time sync",
        desc: "Push reliable updates to ERP, CRM, marketplaces and downstream products.",
      },
      {
        title: "Audit & compliance",
        desc: "Full audit trails and access controls for regulated environments.",
      },
    ],
    useCases: [
      {
        title: "Multi-system enterprises",
        desc: "Stitch ERP, CRM, marketplaces and custom apps into one truth.",
      },
      {
        title: "Data teams",
        desc: "Skip the plumbing and ship analytics, ML and reporting on solid ground.",
      },
      {
        title: "Logiforma products",
        desc: "Power Campus, ChannelPilot and Workforce with the same data backbone.",
      },
    ],
    metrics: [
      { value: "1×", label: "Single source of truth" },
      { value: "Real-time", label: "Data freshness" },
      { value: "Open", label: "API-first by design" },
    ],
    pricing: {
      intro:
        "Priced per environment (one production cluster, with non-prod sandboxes included). Annual billing is the best value.",
      plans: [
        {
          name: "Standard",
          description: "A reliable master-data and pipeline foundation for growing teams.",
          prices: { monthly: 1500, quarterly: 4200, yearly: 14400 },
          unit: "per environment",
          features: [
            "Master data management",
            "Batch & streaming pipelines",
            "Built-in governance & lineage",
            "Open APIs & webhooks",
            "Standard data quality checks",
            "Email support",
          ],
        },
        {
          name: "Pro",
          description: "Higher throughput, deeper governance and broader integrations.",
          prices: { monthly: 4000, quarterly: 11000, yearly: 38400 },
          unit: "per environment",
          features: [
            "Everything in Standard",
            "Higher pipeline throughput & SLAs",
            "Advanced governance & access controls",
            "Inventory funnel & reservations",
            "Real-time sync to downstream systems",
            "Priority 24×7 support",
          ],
          badge: "Popular",
        },
        {
          name: "AI Pro",
          description:
            "AI-native data operations — anomaly detection, lineage and natural-language insights.",
          prices: { monthly: 7500, quarterly: 21000, yearly: 72000 },
          unit: "per environment",
          features: [
            "Everything in Pro",
            "AI anomaly & data-quality detection",
            "AI lineage & schema inference",
            "AI data-steward assistant",
            "Natural-language reporting & exploration",
            "AI-generated executive insights",
          ],
          highlighted: true,
          badge: "AI",
        },
      ],
      footnote:
        "Volume-based discounts available for multi-environment and dedicated-infrastructure deployments.",
    },
  };
