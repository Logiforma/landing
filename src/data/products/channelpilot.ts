import type { ProductDetail } from "./types";

export const channelpilot: ProductDetail = {
    id: "channelpilot",
    slug: "/products/channelpilot",
    eyebrow: "Distribution · Infor M3",
    name: "ChannelPilot",
    accent: "#f59e0b",
    accentSoft: "#fef3c7",
    glyph: "Cp",
    formerly: "formerly known as Infor M3 — Channel Plan",
    tagline: "Channel and distribution planning, native to Infor M3.",
    shortDesc:
      "Plan, allocate and execute across distributors, retailers and marketplaces — connected directly to Infor M3 with no brittle middleware.",
    longDesc:
      "ChannelPilot is a purpose-built planning and execution layer for organizations running Infor M3. It eliminates the brittle middleware between your ERP and your channels — connecting distributors, retailers and marketplaces with native integrations, intelligent allocation and real-time visibility. Move from reactive firefighting to predictive channel intelligence.",
    highlights: [
      "Native Infor M3 integration",
      "Channel & SKU-level planning",
      "Marketplace orchestration",
      "Real-time partner workflows",
    ],
    features: [
      {
        title: "Native Infor M3 integration",
        desc: "Production-grade connectors that bypass middleware and custom glue code.",
      },
      {
        title: "Channel allocation",
        desc: "Smart allocation across regions, partners and SKUs with live constraints.",
      },
      {
        title: "Demand forecasting",
        desc: "AI-assisted forecasts using ERP, historical and external signals.",
      },
      {
        title: "Marketplace orchestration",
        desc: "Centralized control of multi-channel inventory and orders.",
      },
      {
        title: "Partner workflows",
        desc: "Distributor-facing portals for confirmations, exceptions and visibility.",
      },
      {
        title: "Real-time dashboards",
        desc: "KPI-driven views built around how your channel teams actually work.",
      },
      {
        title: "Exception management",
        desc: "Catch and resolve allocation, stock and order issues before they cascade.",
      },
      {
        title: "Audit & traceability",
        desc: "Every plan, decision and adjustment captured for governance and review.",
      },
      {
        title: "Scenario planning",
        desc: "Model demand spikes, launches and disruptions before committing.",
      },
    ],
    useCases: [
      {
        title: "Fashion & retail",
        desc: "Manage seasonal demand, allocations and marketplace ops without bottlenecks.",
      },
      {
        title: "HVAC distribution",
        desc: "Coordinate dealer networks, parts and field availability in real time.",
      },
      {
        title: "Multi-region brands",
        desc: "Plan across regions and partners with one consistent execution layer.",
      },
    ],
    metrics: [
      { value: "20x", label: "Seasonal demand handled" },
      { value: "90%", label: "Reduction in manual coordination" },
      { value: "0", label: "Brittle middleware required" },
    ],
    pricing: {
      intro:
        "Priced per organization, regardless of SKU or channel count. Annual billing is the best value; quarterly and monthly options are available for shorter commitments.",
      plans: [
        {
          name: "Standard",
          description: "Everything you need to run channel planning natively on Infor M3.",
          prices: { monthly: 2400, quarterly: 7000, yearly: 25000 },
          unit: "per organization",
          features: [
            "Native Infor M3 integration",
            "Channel & SKU-level allocation",
            "Demand forecasting",
            "Partner & marketplace workflows",
            "Real-time dashboards",
            "Exception management",
            "Standard support",
          ],
        },
        {
          name: "AI Pro",
          description:
            "Predictive channel intelligence powered by AI — for teams ready to move beyond reactive planning.",
          prices: { monthly: 3800, quarterly: 11200, yearly: 40000 },
          unit: "per organization",
          features: [
            "Everything in Standard",
            "AI demand sensing & anomaly detection",
            "AI-driven allocation optimization",
            "Scenario simulations & what-if planning",
            "AI-generated executive reports",
            "Priority 24×7 support",
          ],
          highlighted: true,
          badge: "AI",
        },
        {
          name: "Enterprise",
          description:
            "Multi-entity Infor M3 deployments, custom connectors and dedicated infrastructure.",
          prices: { monthly: null, quarterly: null, yearly: null },
          unit: "tailored",
          customLabel: "Custom",
          features: [
            "Everything in AI Pro",
            "Multi-entity / multi-tenant M3 setups",
            "Custom connectors & data models",
            "Dedicated infrastructure & SLAs",
            "Named solution architect",
          ],
          ctaLabel: "Talk to sales",
        },
      ],
      footnote:
        "All plans include implementation support. Annual contracts include 2 months of guided onboarding.",
    },
  };
