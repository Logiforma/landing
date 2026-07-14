<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'
import { RouterLink } from 'vue-router'
import { products } from '@/data/products'

function startingFrom(p: (typeof products)[number]): string {
  if (!p.pricing) return 'Custom'
  const yearly = p.pricing.plans
    .map((pl) => pl.prices.yearly)
    .filter((v): v is number => v != null)
  if (yearly.length === 0) {
    return p.pricing.plans.find((pl) => pl.customLabel)?.customLabel ?? 'Custom'
  }
  const min = Math.min(...yearly)
  if (min < 100) return `$${min}/user · mo`
  return `$${min.toLocaleString('en-US')}/yr`
}

function startingPlan(p: (typeof products)[number]): string {
  return p.pricing?.plans[0]?.name ?? ''
}

const faqs = [
  {
    q: 'How is each product priced?',
    a: 'Each product has its own pricing model — Campus by campus and user count, ChannelPilot per organization, Workforce per employee and Nexus per environment. Visit any product page for full details and a billing-cycle toggle.',
  },
  {
    q: 'Can we mix and match products?',
    a: 'Yes. You can start with one product and add more later. Bundle discounts are available when you adopt two or more — talk to us for a tailored quote.',
  },
  {
    q: 'What does AI Pro include?',
    a: 'Every product has an AI Pro plan with use-case-specific AI: Campus adds AI report cards, LMS tutoring and at-risk alerts; ChannelPilot adds AI demand sensing and allocation; Workforce adds AI screening, performance insights and attrition prediction; Nexus adds anomaly detection and natural-language reporting.',
  },
  {
    q: 'Do you offer monthly billing?',
    a: 'Yes — every plan supports monthly, quarterly and annual billing. Annual offers the best value; monthly and quarterly are available for shorter commitments.',
  },
  {
    q: 'Is there a free trial or pilot?',
    a: 'Absolutely. We can scope a focused pilot to demonstrate value within a specific workflow before committing to a full deployment.',
  },
  {
    q: 'How do you handle data security?',
    a: 'We maintain GDPR and DPDP-aligned infrastructure. Data is encrypted at rest and in transit, with regular security audits and access controls.',
  },
]

let observer: IntersectionObserver | null = null

function setupScrollAnimations() {
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
          observer?.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.1 }
  )
  document.querySelectorAll('.fade-in').forEach((el) => observer?.observe(el))
}

onMounted(setupScrollAnimations)
onUnmounted(() => observer?.disconnect())
</script>

<template>
  <div class="pricing-page">
    <section class="page-hero">
      <div class="container">
        <span class="section-label fade-in">Pricing</span>
        <h1 class="page-hero-title fade-in">
          Simple, transparent pricing<br />for every product.
        </h1>
        <p class="page-hero-desc fade-in">
          Each product is priced for its own reality — by campus, organization, employee or
          environment. Pick monthly, quarterly or yearly billing on every plan. Every product has an
          AI Pro tier when you&rsquo;re ready to automate.
        </p>
      </div>
    </section>

    <!-- Per-product pricing summary -->
    <section class="section">
      <div class="container">
        <div class="product-pricing-grid">
          <RouterLink
            v-for="(p, i) in products"
            :key="p.id"
            :to="`${p.slug}#pricing`"
            class="product-pricing-card fade-in"
            :style="{ transitionDelay: `${i * 0.05}s` }"
          >
            <span class="product-eyebrow">{{ p.eyebrow }}</span>
            <h2 class="product-name">{{ p.name }}</h2>
            <p class="product-tagline">{{ p.tagline }}</p>

            <div class="price-block">
              <span class="price-from">From</span>
              <span class="price-amount">{{ startingFrom(p) }}</span>
              <span class="price-plan" v-if="startingPlan(p)">· {{ startingPlan(p) }} plan</span>
            </div>

            <p class="price-unit" v-if="p.pricing && p.pricing.plans[0]">
              {{ p.pricing.plans[0].unit
              }}<template v-if="p.pricing.plans[0].prices.yearly != null"> · billed yearly</template>
            </p>

            <ul class="plan-list" v-if="p.pricing">
              <li v-for="plan in p.pricing.plans" :key="plan.name">
                <span class="dot" :class="{ accent: plan.highlighted }" aria-hidden="true"></span>
                <span class="plan-list-name">{{ plan.name }}</span>
                <span v-if="plan.badge" class="plan-list-badge">{{ plan.badge }}</span>
              </li>
            </ul>

            <span class="product-link">
              View {{ p.name }} pricing <span aria-hidden="true">→</span>
            </span>
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- AI Pro callout -->
    <section class="section ai-callout-section">
      <div class="container">
        <div class="ai-callout fade-in">
          <div>
            <span class="section-label">AI Pro</span>
            <h2>AI, where it actually moves the needle.</h2>
            <p>
              Every product ships with an optional AI Pro tier. Campus uses AI for report cards,
              LMS tutoring and early-warning alerts on at-risk students. ChannelPilot turns demand
              sensing, allocation and scenario planning into a co-pilot for your channel team.
              Workforce automates screening, performance insights and attrition prediction. Core
              Data Platform adds anomaly detection, lineage inference and natural-language
              reporting on top of your master data.
            </p>
          </div>
          <div class="ai-cta">
            <RouterLink to="/contact" class="btn btn-accent">Talk to us about AI Pro</RouterLink>
          </div>
        </div>
      </div>
    </section>

    <section class="section faq">
      <div class="container">
        <header class="section-header fade-in">
          <span class="section-label">FAQ</span>
          <h2 class="section-title">Common questions.</h2>
        </header>
        <div class="faq-list">
          <details
            v-for="(item, i) in faqs"
            :key="i"
            class="faq-item fade-in"
            :style="{ transitionDelay: `${i * 0.04}s` }"
          >
            <summary>
              <span>{{ item.q }}</span>
              <span class="faq-icon" aria-hidden="true">+</span>
            </summary>
            <p>{{ item.a }}</p>
          </details>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="inline-cta fade-in">
          <div>
            <h3>Need a tailored quote?</h3>
            <p>Multi-product bundles, multi-campus universities and large enterprises &mdash; we&rsquo;ll scope it for you.</p>
          </div>
          <RouterLink to="/contact" class="btn btn-accent">Request a proposal</RouterLink>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.page-hero {
  padding: calc(var(--nav-height) + 80px) 0 64px;
  border-bottom: 1px solid var(--color-border);
  background: linear-gradient(180deg, var(--color-bg-soft) 0%, var(--color-white) 100%);
}

.page-hero-title {
  font-size: clamp(2.25rem, 5vw, 3.5rem);
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -0.03em;
  margin-bottom: 20px;
  color: var(--color-text);
}

.page-hero-desc {
  font-size: 1.125rem;
  color: var(--color-text-muted);
  max-width: 680px;
  line-height: 1.65;
}

/* Product pricing summary cards */
.product-pricing-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

.product-pricing-card {
  display: flex;
  flex-direction: column;
  padding: 32px 30px;
  background: var(--color-white);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  transition: border-color var(--transition), transform var(--transition), box-shadow var(--transition);
  position: relative;
}

.product-pricing-card:hover {
  border-color: var(--color-border-strong);
  transform: translateY(-3px);
  box-shadow: var(--shadow-lg);
}

.product-eyebrow {
  font-size: 0.7rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: var(--color-accent);
  margin-bottom: 12px;
}

.product-name {
  font-size: 1.5rem;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: var(--color-text);
  margin-bottom: 4px;
}

.product-tagline {
  font-size: 0.9375rem;
  color: var(--color-text-muted);
  line-height: 1.55;
  margin-bottom: 22px;
}

.price-block {
  display: flex;
  align-items: baseline;
  gap: 8px;
  margin-bottom: 4px;
  flex-wrap: wrap;
}

.price-from {
  font-size: 0.8125rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  font-weight: 700;
  color: var(--color-text-muted);
}

.price-amount {
  font-size: 1.875rem;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: var(--color-text);
  line-height: 1;
}

.price-plan {
  font-size: 0.8125rem;
  color: var(--color-text-muted);
  font-weight: 500;
}

.price-unit {
  font-size: 0.8125rem;
  color: var(--color-text-muted);
  margin-bottom: 20px;
}

.plan-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
  border-top: 1px solid var(--color-border);
  padding-top: 16px;
  margin-bottom: 22px;
}

.plan-list li {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 0.875rem;
  color: var(--color-text-secondary);
}

.dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--color-text-dim);
  flex-shrink: 0;
}

.dot.accent { background: var(--color-accent); }

.plan-list-name { font-weight: 600; color: var(--color-text); }

.plan-list-badge {
  margin-left: auto;
  font-size: 0.65rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  padding: 2px 8px;
  border-radius: 4px;
  background: var(--color-bg-soft);
  color: var(--color-text-secondary);
  border: 1px solid var(--color-border);
}

.product-link {
  margin-top: auto;
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--color-accent);
  display: inline-flex;
  align-items: center;
  gap: 4px;
  transition: gap var(--transition);
}

.product-pricing-card:hover .product-link { gap: 8px; }

/* AI callout */
.ai-callout-section { background: var(--color-bg-soft); }
.ai-callout {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 32px;
  align-items: center;
  padding: 40px;
  background: var(--color-white);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  box-shadow: var(--shadow-sm);
}
.ai-callout h2 {
  font-size: clamp(1.5rem, 2.4vw, 2rem);
  font-weight: 800;
  letter-spacing: -0.02em;
  color: var(--color-text);
  margin: 12px 0 14px;
}
.ai-callout p {
  font-size: 0.9375rem;
  color: var(--color-text-muted);
  line-height: 1.7;
}
.ai-cta { display: flex; justify-content: flex-end; }

/* Section header (shared local copy) */
.section-header {
  text-align: center;
  max-width: 720px;
  margin: 0 auto 36px;
}

/* FAQ */
.faq-list { max-width: 720px; margin: 0 auto; }
.faq-item {
  background: var(--color-white);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  margin-bottom: 12px;
  transition: border-color var(--transition);
}
.faq-item:hover { border-color: var(--color-border-strong); }
.faq-item summary {
  list-style: none;
  cursor: pointer;
  padding: 18px 22px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  font-weight: 600;
  font-size: 0.9375rem;
  color: var(--color-text);
}
.faq-item summary::-webkit-details-marker { display: none; }
.faq-icon {
  font-size: 1.25rem;
  color: var(--color-text-muted);
  transition: transform var(--transition);
}
.faq-item[open] .faq-icon { transform: rotate(45deg); color: var(--color-accent); }
.faq-item p {
  padding: 0 22px 18px;
  font-size: 0.9375rem;
  color: var(--color-text-muted);
  line-height: 1.65;
}

/* Inline CTA */
.inline-cta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 36px 40px;
  background: var(--color-white);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  gap: 24px;
  box-shadow: var(--shadow-sm);
}
.inline-cta h3 {
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--color-text);
  margin-bottom: 6px;
}
.inline-cta p {
  font-size: 0.9375rem;
  color: var(--color-text-muted);
}

@media (max-width: 880px) {
  .product-pricing-grid { grid-template-columns: 1fr; }
  .ai-callout { grid-template-columns: 1fr; padding: 28px; }
  .ai-cta { justify-content: flex-start; }
  .inline-cta { flex-direction: column; text-align: center; padding: 28px 24px; }
}
</style>
