export interface ProductFeature {
  title: string;
  desc: string;
}

export interface PricingPlan {
  name: string;
  description: string;
  prices: {
    monthly: number | null;
    quarterly: number | null;
    yearly: number | null;
  };
  unit: string;
  features: string[];
  highlighted?: boolean;
  badge?: string;
  ctaLabel?: string;
  customLabel?: string;
}

export interface ProductPricing {
  intro?: string;
  plans: PricingPlan[];
  footnote?: string;
}

export interface ProductDetail {
  id: string;
  slug: string;
  eyebrow: string;
  name: string;
  formerly?: string;
  tagline: string;
  shortDesc: string;
  longDesc: string;
  highlights: string[];
  features: ProductFeature[];
  useCases: { title: string; desc: string }[];
  metrics?: { value: string; label: string }[];
  pricing?: ProductPricing;
  /** Hex used for per-product accents on cards/illustrations. */
  accent: string;
  /** Soft tint of the same hue, used for backgrounds. */
  accentSoft: string;
  /** Short symbolic glyph (1–3 chars) used in product mark. */
  glyph: string;
}

export const products: ProductDetail[] = [
  {
    id: "campus",
    slug: "/products/campus",
    eyebrow: "Education",
    name: "Campus",
    accent: "#2563eb",
    accentSoft: "#e6efff",
    glyph: "Cm",
    formerly: "For schools, colleges and universities",
    tagline: "A modern operating system for educational institutions.",
    shortDesc:
      "Run admissions, academics, fees and family communication on one secure, easy-to-use platform — built for schools and colleges alike.",
    longDesc:
      "Campus brings every operation of a modern educational institution onto a single, intuitive platform — from admissions and academics to fees, transport and parent communication. Whether you run a single school or a multi-campus university, Campus scales with you and stays simple for the people who use it every day.",
    highlights: [
      "Schools, colleges & universities",
      "Multi-campus, multi-program",
      "Web, iOS & Android",
      "Roles for staff, students & parents",
    ],
    features: [
      {
        title: "Admissions & enrollment",
        desc: "Online applications, document collection, merit lists, seat allocation and offer letters.",
      },
      {
        title: "Fees & finance",
        desc: "Flexible fee structures, online payments, receipts, scholarships and reconciliation.",
      },
      {
        title: "Academics",
        desc: "Timetables, gradebooks, exam scheduling, report cards, curriculum and credit tracking.",
      },
      {
        title: "Attendance",
        desc: "Biometric, RFID and mobile attendance with automated parent and guardian notifications.",
      },
      {
        title: "Stakeholder portals",
        desc: "Dedicated experiences for students, parents, faculty, administrators and management.",
      },
      {
        title: "Transport & hostel",
        desc: "Routes, vehicles, rooms, allocations and live updates for boarders and day scholars.",
      },
      {
        title: "Library & resources",
        desc: "Cataloguing, lending, reservations and digital resource management.",
      },
      {
        title: "Communication",
        desc: "Announcements, circulars, fee reminders and event updates across SMS, email and push.",
      },
      {
        title: "Reporting & insights",
        desc: "KPIs that matter to school heads, principals, deans and trustees — at a glance.",
      },
    ],
    useCases: [
      {
        title: "K–12 schools",
        desc: "Run a primary, secondary or composite school with parent-facing visibility built in.",
      },
      {
        title: "Colleges & universities",
        desc: "Manage programs, departments, credits and multi-campus administration.",
      },
      {
        title: "Multi-branch groups",
        desc: "Standardize operations across a network of institutions while preserving local nuance.",
      },
    ],
    metrics: [
      { value: "100K+", label: "Students supported per institution" },
      { value: "K–PG", label: "From kindergarten to post-graduate" },
      { value: "99.9%", label: "Platform uptime" },
    ],
    pricing: {
      intro:
        "Priced per campus by total active users (students, parents, faculty and admins). Annual billing offers the best value; quarterly and monthly options are available.",
      plans: [
        {
          name: "Starter",
          description: "Single campus, up to 1,000 active users.",
          prices: { monthly: 550, quarterly: 1500, yearly: 4800 },
          unit: "flat per campus",
          features: [
            "Admissions, fees & academics",
            "Attendance & gradebooks",
            "Parent, student & staff portals",
            "Web, iOS & Android apps",
            "Email & chat support",
          ],
        },
        {
          name: "Growth",
          description: "Up to 5,000 active users. Most popular for K–12 and small colleges.",
          prices: { monthly: 1500, quarterly: 4200, yearly: 14400 },
          unit: "flat per campus",
          features: [
            "Everything in Starter",
            "Transport, hostel & library",
            "Advanced reporting & dashboards",
            "Priority support & onboarding",
            "Custom fee structures & scholarships",
          ],
          badge: "Popular",
        },
        {
          name: "AI Pro",
          description: "Add AI to any tier. Designed for institutions ready to automate at scale.",
          prices: { monthly: 2400, quarterly: 6800, yearly: 24000 },
          unit: "add-on per campus",
          features: [
            "AI report cards & teacher comments",
            "AI tutor & LMS content generation",
            "Attendance anomaly detection",
            "At-risk student early warnings",
            "AI parent-communication summaries",
            "Natural-language reporting",
          ],
          highlighted: true,
          badge: "AI",
        },
      ],
      footnote:
        "Multi-campus universities (15,000+ users) and per-user metered pricing ($6/user/year) are available — contact us for a tailored quote.",
    },
  },
  {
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
  },
  {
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
  },
  {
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
  },
  {
    id: "forge",
    slug: "/products/forge",
    eyebrow: "Bespoke Solutions",
    name: "Forge",
    accent: "#e11d48",
    accentSoft: "#ffe4e6",
    glyph: "Fg",
    formerly: "Custom-built products, operated on our cloud",
    tagline: "Your product, engineered and run on our cloud.",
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
  },
];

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
