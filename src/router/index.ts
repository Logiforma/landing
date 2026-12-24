import { createRouter, createWebHistory } from "vue-router";

const SITE = "https://logiforma.com";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "home",
      component: () => import("@/views/HomeView.vue"),
      meta: {
        title: "Logiforma — One platform for every business application",
        description:
          "Logiforma is the unified platform behind Campus, ChannelPilot for Infor M3, Workforce, Nexus and Forge — built for modern enterprises.",
      },
    },
    {
      path: "/about",
      name: "about",
      component: () => import("@/views/AboutView.vue"),
      meta: {
        title: "About — The digital backbone for enterprise operations | Logiforma",
        description:
          "Learn how Logiforma is redefining enterprise operations through innovation, customer-centricity and scalable digital products.",
      },
    },
    {
      path: "/products",
      name: "products",
      component: () => import("@/views/ProductsView.vue"),
      meta: {
        title: "Products — Campus, ChannelPilot, Workforce, Nexus & Forge | Logiforma",
        description:
          "Explore the Logiforma product suite: Campus (school & college ERP), ChannelPilot (Infor M3 channel planning), Workforce (HR & people ops), Nexus (data infrastructure) and Forge (bespoke solutions).",
      },
    },
    {
      path: "/products/campus",
      name: "product-campus",
      component: () => import("@/views/products/CampusView.vue"),
      meta: {
        title: "Campus — Modern ERP for schools, colleges & universities | Logiforma",
        description:
          "Campus by Logiforma is the operating system for educational institutions — admissions, academics, fees, attendance and parent communication on one platform.",
      },
    },
    {
      path: "/products/channelpilot",
      name: "product-channelpilot",
      component: () => import("@/views/products/ChannelPilotView.vue"),
      meta: {
        title: "ChannelPilot — Channel planning for Infor M3 | Logiforma",
        description:
          "ChannelPilot is a native Infor M3 planning and execution layer for distribution, marketplaces and partner workflows. No brittle middleware.",
      },
    },
    {
      path: "/products/workforce",
      name: "product-workforce",
      component: () => import("@/views/products/WorkforceView.vue"),
      meta: {
        title: "Workforce — Modern HR & people operations | Logiforma",
        description:
          "Workforce unifies HRIS, attendance, leave, payroll and performance into one calm, modern platform for fast-moving organizations.",
      },
    },
    {
      path: "/products/nexus",
      name: "product-nexus",
      component: () => import("@/views/products/NexusView.vue"),
      meta: {
        title: "Nexus — The connective tissue of your enterprise data | Logiforma",
        description:
          "Nexus is the unified, governed source of truth for customers, products, inventory and partners — feeding every product, dashboard and integration.",
      },
    },
    {
      path: "/products/forge",
      name: "product-forge",
      component: () => import("@/views/products/ForgeView.vue"),
      meta: {
        title: "Forge — Bespoke solutions built on the Logiforma cloud | Logiforma",
        description:
          "Forge is our bespoke engagement — we tailor the Logiforma platform to your exact workflow and build, host and operate a custom product on our secure cloud.",
      },
    },
    {
      path: "/services",
      redirect: "/products",
    },
    {
      path: "/pricing",
      name: "pricing",
      component: () => import("@/views/PricingView.vue"),
      meta: {
        title: "Pricing — Enterprise solutions tailored to your scale | Logiforma",
        description:
          "Transparent, scope-based pricing for the Logiforma product suite. Dedicated infrastructure, SLA-backed uptime and 24/7 support.",
      },
    },
    {
      path: "/contact",
      name: "contact",
      component: () => import("@/views/ContactView.vue"),
      meta: {
        title: "Contact — Get a demo | Logiforma",
        description:
          "Book a personalized walkthrough of our products. Free initial assessment, response within 24 hours. GDPR & DPDP aligned.",
      },
    },
    {
      path: "/privacy",
      name: "privacy",
      component: () => import("@/views/PrivacyView.vue"),
      meta: {
        title: "Privacy Policy | Logiforma",
        description:
          "Logiforma privacy policy. GDPR and DPDP compliant data protection practices for enterprise platform users.",
      },
    },
    {
      path: "/terms",
      name: "terms",
      component: () => import("@/views/TermsView.vue"),
      meta: {
        title: "Terms of Service | Logiforma",
        description:
          "Terms of service governing the use of Logiforma PaaS and SaaS enterprise platform.",
      },
    },
  ],
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) return savedPosition;
    if (to.hash) {
      return { el: to.hash, behavior: "smooth", top: 80 };
    }
    return { top: 0 };
  },
});

router.beforeEach((to) => {
  const title =
    (to.meta.title as string) || "Logiforma — Digital Backbone for Enterprise Operations";
  const description =
    (to.meta.description as string) ||
    "Transform your enterprise ERP ecosystem with intelligent automation, seamless integrations and data-driven insights.";

  document.title = title;

  const setMeta = (attr: string, key: string, value: string) => {
    let el = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
    if (!el) {
      el = document.createElement("meta");
      el.setAttribute(attr, key);
      document.head.appendChild(el);
    }
    el.setAttribute("content", value);
  };

  setMeta("name", "description", description);
  setMeta("property", "og:title", title);
  setMeta("property", "og:description", description);
  setMeta("property", "og:url", `${SITE}${to.path}`);
  setMeta("name", "twitter:title", title);
  setMeta("name", "twitter:description", description);

  let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!canonical) {
    canonical = document.createElement("link");
    canonical.setAttribute("rel", "canonical");
    document.head.appendChild(canonical);
  }
  canonical.setAttribute("href", `${SITE}${to.path}`);
});

export default router;
