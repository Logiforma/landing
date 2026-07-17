import type { ProductDetail } from "./types";

export const workforce: ProductDetail = {
    id: "workforce",
    slug: "/products/workforce",
    eyebrow: "People Operations",
    name: "Workforce",
    accent: "#10b981",
    accentSoft: "#d1fae5",
    glyph: "Wf",
    tagline: "A modern home for your people operations.",
    shortDesc:
      "A unified suite for HRIS, attendance, leave, payroll and performance — built for fast-moving organizations that have outgrown spreadsheets and legacy HR tools.",
    longDesc:
      "Workforce is a unified people platform that replaces the patchwork of legacy HR tools, spreadsheets and manual processes. It brings HRIS, attendance, leave, payroll and performance into one calm, consistent experience — for the HR team, for managers and for every employee.",
    highlights: [
      "One platform, end-to-end",
      "Compliant payroll out of the box",
      "Self-service mobile apps",
      "Modern performance & growth",
    ],
    features: [
      {
        title: "HRIS",
        desc: "Single source of truth for employee records, contracts and lifecycle events.",
      },
      {
        title: "Attendance & shifts",
        desc: "Geo, biometric and mobile attendance with shift planning and overtime rules.",
      },
      {
        title: "Leave management",
        desc: "Configurable policies, balances, approvals, calendars and accruals.",
      },
      {
        title: "Payroll & compliance",
        desc: "Statutory compliance, salary structures, deductions and pay run automation.",
      },
      {
        title: "Performance",
        desc: "Goals, check-ins, 360° reviews and growth conversations that managers actually use.",
      },
      {
        title: "Onboarding & offboarding",
        desc: "Structured journeys with task lists, document collection and access control.",
      },
      {
        title: "Self-service mobile",
        desc: "Employees handle requests, payslips, approvals and updates on the go.",
      },
      {
        title: "Analytics",
        desc: "Headcount, attrition, attendance and payroll insights for leadership.",
      },
      {
        title: "Integrations",
        desc: "Plug into your existing identity, finance and collaboration stack.",
      },
    ],
    useCases: [
      {
        title: "Growing companies",
        desc: "Replace spreadsheets and legacy HR with a calm, modern platform.",
      },
      {
        title: "Multi-location teams",
        desc: "Standardize attendance, leave and payroll across offices and regions.",
      },
      {
        title: "Compliance-heavy industries",
        desc: "Stay compliant with statutory and contractual obligations by default.",
      },
    ],
    metrics: [
      { value: "90%", label: "Reduction in HR ticket volume" },
      { value: "1×", label: "Single platform for HR ops" },
      { value: "24×7", label: "Self-service for employees" },
    ],
    pricing: {
      intro:
        "Priced per active employee. Toggle between annual, quarterly and monthly billing — annual offers the best per-employee rate.",
      plans: [
        {
          name: "Starter",
          description: "Core HRIS for fast-moving teams replacing spreadsheets.",
          prices: { monthly: 5, quarterly: 4.5, yearly: 4 },
          unit: "per employee / month",
          features: [
            "HRIS & employee records",
            "Attendance & shifts",
            "Leave management",
            "Self-service mobile apps",
            "Org chart & directory",
            "Email support",
          ],
        },
        {
          name: "Growth",
          description: "Full people-ops stack with payroll, performance and analytics.",
          prices: { monthly: 8, quarterly: 7.5, yearly: 7 },
          unit: "per employee / month",
          features: [
            "Everything in Starter",
            "Payroll & statutory compliance",
            "Performance & 360° reviews",
            "Onboarding & offboarding journeys",
            "Advanced analytics",
            "Integrations (identity, finance, collab)",
          ],
          badge: "Popular",
        },
        {
          name: "AI Pro",
          description: "AI-assisted hiring, performance and people analytics.",
          prices: { monthly: 12, quarterly: 11, yearly: 10 },
          unit: "per employee / month",
          features: [
            "Everything in Growth",
            "AI resume screening & shortlisting",
            "AI performance insights & coaching",
            "Attrition prediction & retention nudges",
            "AI policy & HR-help assistant",
            "AI-generated reports & dashboards",
          ],
          highlighted: true,
          badge: "AI",
        },
      ],
      footnote:
        "Minimum 25 employees. Volume discounts available for organizations with 500+ employees.",
    },
  };
