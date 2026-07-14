<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { products, type ProductDetail } from '@/data/products'

const props = defineProps<{ productId: string }>()

const product = computed<ProductDetail>(() => {
  const found = products.find((p) => p.id === props.productId)
  if (!found) throw new Error(`Unknown product: ${props.productId}`)
  return found
})

const otherProducts = computed(() =>
  products.filter((p) => p.id !== props.productId).slice(0, 3)
)

const hasNumericPricing = computed(() =>
  !!product.value.pricing?.plans.some(
    (pl) =>
      pl.prices.monthly != null ||
      pl.prices.quarterly != null ||
      pl.prices.yearly != null
  )
)

type BillingCycle = 'monthly' | 'quarterly' | 'yearly'
const billingCycle = ref<BillingCycle>('yearly')

const cycleOptions: { value: BillingCycle; label: string; suffix: string; hint?: string }[] = [
  { value: 'monthly', label: 'Monthly', suffix: '/mo' },
  { value: 'quarterly', label: 'Quarterly', suffix: '/qtr' },
  { value: 'yearly', label: 'Yearly', suffix: '/yr', hint: 'Best value' },
]

function formatPrice(n: number): string {
  if (n < 100 && !Number.isInteger(n)) return `$${n.toFixed(2)}`
  if (n < 100) return `$${n}`
  return `$${n.toLocaleString('en-US')}`
}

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
  <article class="product-page">
    <!-- Hero -->
    <section class="page-hero">
      <div class="container">
        <nav class="breadcrumb fade-in" aria-label="Breadcrumb">
          <RouterLink to="/products">Products</RouterLink>
          <span aria-hidden="true">/</span>
          <span>{{ product.name }}</span>
        </nav>

        <span class="section-label fade-in">{{ product.eyebrow }}</span>
        <h1 class="page-hero-title fade-in">{{ product.name }}</h1>
        <p v-if="product.formerly" class="formerly fade-in">{{ product.formerly }}</p>
        <p class="hero-tagline fade-in">{{ product.tagline }}</p>
        <p class="hero-desc fade-in">{{ product.longDesc }}</p>

        <div class="hero-cta fade-in">
          <RouterLink to="/contact" class="btn btn-accent">Get a demo</RouterLink>
          <a v-if="product.pricing" href="#pricing" class="btn btn-outline">See pricing</a>
          <RouterLink v-else to="/pricing" class="btn btn-outline">See pricing</RouterLink>
        </div>

        <ul class="highlights fade-in">
          <li v-for="h in product.highlights" :key="h">
            <span class="dot" aria-hidden="true"></span>{{ h }}
          </li>
        </ul>
      </div>
    </section>

    <!-- Metrics -->
    <section v-if="product.metrics?.length" class="metrics">
      <div class="container">
        <div class="metrics-grid">
          <div v-for="m in product.metrics" :key="m.label" class="metric fade-in">
            <span class="metric-value">{{ m.value }}</span>
            <span class="metric-label">{{ m.label }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Features -->
    <section class="section features">
      <div class="container">
        <header class="section-header fade-in">
          <span class="section-label">Capabilities</span>
          <h2 class="section-title">Everything you need, in one place.</h2>
          <p class="section-subtitle">
            A complete set of capabilities — built for the way teams actually work.
          </p>
        </header>

        <div class="feature-grid">
          <div
            v-for="(f, i) in product.features"
            :key="f.title"
            class="feature-item fade-in"
            :style="{ transitionDelay: `${(i % 3) * 0.05}s` }"
          >
            <h3 class="feature-title">{{ f.title }}</h3>
            <p class="feature-desc">{{ f.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Use cases -->
    <section v-if="product.useCases?.length" class="section use-cases">
      <div class="container">
        <header class="section-header fade-in">
          <span class="section-label">Built for</span>
          <h2 class="section-title">Who runs on {{ product.name }}.</h2>
        </header>

        <div class="use-case-grid">
          <div
            v-for="(uc, i) in product.useCases"
            :key="uc.title"
            class="use-case-card fade-in"
            :style="{ transitionDelay: `${i * 0.06}s` }"
          >
            <h3>{{ uc.title }}</h3>
            <p>{{ uc.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Pricing -->
    <section v-if="product.pricing" id="pricing" class="section pricing">
      <div class="container">
        <header class="section-header fade-in">
          <span class="section-label">Pricing</span>
          <h2 class="section-title">{{ product.name }} pricing.</h2>
          <p v-if="product.pricing.intro" class="section-subtitle">{{ product.pricing.intro }}</p>
        </header>

        <div class="cycle-toggle fade-in" role="tablist" aria-label="Billing cycle" v-if="hasNumericPricing">
          <button
            v-for="opt in cycleOptions"
            :key="opt.value"
            type="button"
            role="tab"
            :aria-selected="billingCycle === opt.value"
            :class="['cycle-btn', { active: billingCycle === opt.value }]"
            @click="billingCycle = opt.value"
          >
            {{ opt.label }}
            <span v-if="opt.hint" class="cycle-hint">{{ opt.hint }}</span>
          </button>
        </div>

        <div class="plans-grid">
          <div
            v-for="(plan, i) in product.pricing.plans"
            :key="plan.name"
            :class="['plan-card', 'fade-in', { highlighted: plan.highlighted }]"
            :style="{ transitionDelay: `${i * 0.06}s` }"
          >
            <div class="plan-head">
              <h3 class="plan-name">{{ plan.name }}</h3>
              <span v-if="plan.badge" class="plan-badge">{{ plan.badge }}</span>
            </div>
            <p class="plan-desc">{{ plan.description }}</p>

            <div class="plan-price">
              <template v-if="plan.prices[billingCycle] != null">
                <span class="price-amount">{{ formatPrice(plan.prices[billingCycle] as number) }}</span>
                <span class="price-suffix">
                  {{ cycleOptions.find((c) => c.value === billingCycle)?.suffix }}
                </span>
              </template>
              <template v-else>
                <span class="price-amount">{{ plan.customLabel || 'Custom' }}</span>
              </template>
            </div>
            <p class="plan-unit">{{ plan.unit }}</p>

            <RouterLink to="/contact" class="btn plan-cta" :class="plan.highlighted ? 'btn-accent' : 'btn-outline'">
              {{ plan.ctaLabel || 'Get started' }}
            </RouterLink>

            <ul class="plan-features">
              <li v-for="f in plan.features" :key="f">
                <span class="check" aria-hidden="true">✓</span>{{ f }}
              </li>
            </ul>
          </div>
        </div>

        <p v-if="product.pricing.footnote" class="pricing-footnote fade-in">
          {{ product.pricing.footnote }}
        </p>
      </div>
    </section>

    <!-- Other products -->
    <section class="section others">
      <div class="container">
        <header class="section-header fade-in">
          <span class="section-label">Also on Logiforma</span>
          <h2 class="section-title">Explore the rest of the platform.</h2>
        </header>

        <div class="other-grid">
          <RouterLink
            v-for="(p, i) in otherProducts"
            :key="p.id"
            :to="p.slug"
            class="other-card fade-in"
            :style="{ transitionDelay: `${i * 0.05}s` }"
          >
            <span class="other-eyebrow">{{ p.eyebrow }}</span>
            <h3 class="other-name">{{ p.name }}</h3>
            <p class="other-tagline">{{ p.tagline }}</p>
            <span class="other-link">Learn more <span aria-hidden="true">→</span></span>
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="section cta">
      <div class="container">
        <div class="cta-card fade-in">
          <h2 class="cta-title">Ready to see {{ product.name }} in action?</h2>
          <p class="cta-desc">Get a personalized walkthrough tailored to your operations.</p>
          <div class="cta-buttons">
            <RouterLink to="/contact" class="btn btn-accent">Get a demo</RouterLink>
            <RouterLink to="/pricing" class="btn btn-outline">See pricing</RouterLink>
          </div>
        </div>
      </div>
    </section>
  </article>
</template>

<style scoped>
.page-hero {
  padding: calc(var(--nav-height) + 64px) 0 56px;
  border-bottom: 1px solid var(--color-border);
  background: linear-gradient(180deg, var(--color-bg-soft) 0%, var(--color-white) 100%);
}

.breadcrumb {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.8125rem;
  color: var(--color-text-muted);
  margin-bottom: 24px;
}
.breadcrumb a {
  color: var(--color-text-muted);
  transition: color var(--transition);
}
.breadcrumb a:hover { color: var(--color-text); }
.breadcrumb span[aria-hidden] { color: var(--color-text-dim); }

.page-hero-title {
  font-size: clamp(2.5rem, 6vw, 4.25rem);
  font-weight: 800;
  line-height: 1.05;
  letter-spacing: -0.035em;
  color: var(--color-text);
  margin-bottom: 6px;
}

.formerly {
  font-size: 0.9375rem;
  color: var(--color-text-dim);
  font-style: italic;
  margin-bottom: 16px;
}

.hero-tagline {
  font-size: clamp(1.125rem, 1.6vw, 1.375rem);
  font-weight: 500;
  color: var(--color-text-secondary);
  margin-bottom: 18px;
  max-width: 720px;
  line-height: 1.4;
}

.hero-desc {
  font-size: 1.0625rem;
  color: var(--color-text-muted);
  line-height: 1.7;
  max-width: 720px;
  margin-bottom: 32px;
}

.hero-cta {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 32px;
}

.highlights {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 18px;
  font-size: 0.875rem;
  color: var(--color-text-secondary);
}

.highlights li {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--color-accent);
  flex-shrink: 0;
}

/* Metrics */
.metrics {
  padding: 0;
  position: relative;
  margin-top: -40px;
}

.metrics-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 1px;
  background: var(--color-border);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  overflow: hidden;
  box-shadow: var(--shadow-md);
}

.metric {
  background: var(--color-white);
  padding: 28px 20px;
  text-align: center;
}

.metric-value {
  display: block;
  font-size: clamp(1.5rem, 3vw, 2rem);
  font-weight: 800;
  letter-spacing: -0.025em;
  color: var(--color-text);
  margin-bottom: 6px;
}

.metric-label {
  font-size: 0.8125rem;
  color: var(--color-text-muted);
}

/* Features */
.section-header {
  text-align: center;
  max-width: 720px;
  margin: 0 auto 48px;
}
.section-header .section-subtitle { margin: 0 auto; }

.feature-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 36px 32px;
}

.feature-item {
  position: relative;
  padding-top: 14px;
}

.feature-item::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 28px;
  height: 2px;
  background: var(--color-accent);
  border-radius: 2px;
}

.feature-title {
  font-size: 1.0625rem;
  font-weight: 700;
  color: var(--color-text);
  margin-bottom: 6px;
}

.feature-desc {
  font-size: 0.9rem;
  color: var(--color-text-muted);
  line-height: 1.65;
}

/* Use cases */
.use-cases { background: var(--color-bg-soft); }

.use-case-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 16px;
}

.use-case-card {
  padding: 28px;
  background: var(--color-white);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  transition: all var(--transition);
}

.use-case-card:hover {
  border-color: var(--color-border-strong);
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
}

.use-case-card h3 {
  font-size: 1.0625rem;
  font-weight: 700;
  color: var(--color-text);
  margin-bottom: 8px;
}

.use-case-card p {
  font-size: 0.9rem;
  color: var(--color-text-muted);
  line-height: 1.65;
}

/* Other products */
.other-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

.other-card {
  display: flex;
  flex-direction: column;
  padding: 28px;
  background: var(--color-white);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  transition: all var(--transition);
}

.other-card:hover {
  border-color: var(--color-border-strong);
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
}

.other-eyebrow {
  font-size: 0.7rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: var(--color-accent);
  margin-bottom: 10px;
}

.other-name {
  font-size: 1.25rem;
  font-weight: 700;
  letter-spacing: -0.015em;
  color: var(--color-text);
  margin-bottom: 6px;
}

.other-tagline {
  font-size: 0.9rem;
  color: var(--color-text-muted);
  line-height: 1.6;
  margin-bottom: 18px;
  flex: 1;
}

.other-link {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--color-accent);
  display: inline-flex;
  align-items: center;
  gap: 4px;
  transition: gap var(--transition);
}

.other-card:hover .other-link { gap: 8px; }

/* CTA */
.cta-card {
  text-align: center;
  padding: 56px 32px;
  background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
  border-radius: var(--radius);
  position: relative;
  overflow: hidden;
}

.cta-card::before {
  content: '';
  position: absolute;
  top: -200px;
  left: 50%;
  transform: translateX(-50%);
  width: 700px;
  height: 500px;
  background: radial-gradient(ellipse, var(--color-accent-glow), transparent 70%);
  pointer-events: none;
}

.cta-title {
  font-size: clamp(1.5rem, 2.8vw, 2rem);
  font-weight: 800;
  letter-spacing: -0.025em;
  color: var(--color-white);
  margin-bottom: 12px;
  position: relative;
}

.cta-desc {
  font-size: 1rem;
  color: rgba(255, 255, 255, 0.75);
  margin-bottom: 24px;
  position: relative;
}

.cta-buttons {
  display: flex;
  gap: 12px;
  justify-content: center;
  flex-wrap: wrap;
  position: relative;
}

.cta-card :deep(.btn-outline) {
  background: transparent;
  border-color: rgba(255, 255, 255, 0.2);
  color: var(--color-white);
}

.cta-card :deep(.btn-outline:hover) {
  background: rgba(255, 255, 255, 0.08);
  border-color: rgba(255, 255, 255, 0.4);
}

@media (max-width: 880px) {
  .feature-grid { grid-template-columns: repeat(2, 1fr); }
  .other-grid { grid-template-columns: 1fr; }
  .plans-grid { grid-template-columns: 1fr; }
}

@media (max-width: 560px) {
  .feature-grid { grid-template-columns: 1fr; gap: 24px; }
  .page-hero { padding-top: calc(var(--nav-height) + 40px); }
  .cycle-toggle { flex-wrap: wrap; }
}

/* Pricing */
.pricing { background: var(--color-bg-soft); }

.cycle-toggle {
  display: inline-flex;
  margin: 0 auto 36px;
  padding: 4px;
  background: var(--color-white);
  border: 1px solid var(--color-border);
  border-radius: 999px;
  gap: 2px;
  position: relative;
  left: 50%;
  transform: translateX(-50%);
  box-shadow: var(--shadow-sm);
}

.cycle-btn {
  appearance: none;
  background: transparent;
  border: 0;
  padding: 10px 20px;
  border-radius: 999px;
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--color-text-muted);
  cursor: pointer;
  transition: background var(--transition), color var(--transition);
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-family: inherit;
}

.cycle-btn:hover { color: var(--color-text); }

.cycle-btn.active {
  background: var(--color-text);
  color: var(--color-white);
}

.cycle-hint {
  font-size: 0.65rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  background: var(--color-accent);
  color: var(--color-white);
  padding: 2px 6px;
  border-radius: 4px;
}

.cycle-btn.active .cycle-hint { background: var(--color-white); color: var(--color-accent); }

.plans-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 20px;
  align-items: stretch;
}

.plan-card {
  display: flex;
  flex-direction: column;
  padding: 32px 28px;
  background: var(--color-white);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  transition: border-color var(--transition), transform var(--transition), box-shadow var(--transition);
  position: relative;
}

.plan-card:hover {
  border-color: var(--color-border-strong);
  transform: translateY(-3px);
  box-shadow: var(--shadow-lg);
}

.plan-card.highlighted {
  border-color: var(--color-accent);
  box-shadow: 0 12px 32px rgba(214, 66, 56, 0.18), 0 4px 12px rgba(214, 66, 56, 0.12);
  background: linear-gradient(180deg, #fff 0%, #fff7f6 100%);
}

.plan-card.highlighted:hover {
  box-shadow: 0 18px 48px rgba(214, 66, 56, 0.22), 0 6px 16px rgba(214, 66, 56, 0.14);
}

.plan-head {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 8px;
}

.plan-name {
  font-size: 1.25rem;
  font-weight: 800;
  color: var(--color-text);
  letter-spacing: -0.01em;
}

.plan-badge {
  font-size: 0.65rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  padding: 3px 8px;
  border-radius: 4px;
  background: var(--color-bg-soft);
  color: var(--color-text-secondary);
  border: 1px solid var(--color-border);
}

.plan-card.highlighted .plan-badge {
  background: var(--color-accent);
  color: var(--color-white);
  border-color: var(--color-accent);
}

.plan-desc {
  font-size: 0.875rem;
  color: var(--color-text-muted);
  line-height: 1.55;
  margin-bottom: 20px;
  min-height: 2.6em;
}

.plan-price {
  display: flex;
  align-items: baseline;
  gap: 4px;
  margin-bottom: 4px;
}

.price-amount {
  font-size: 2.25rem;
  font-weight: 800;
  letter-spacing: -0.025em;
  color: var(--color-text);
  line-height: 1;
}

.price-suffix {
  font-size: 0.9375rem;
  font-weight: 500;
  color: var(--color-text-muted);
}

.plan-unit {
  font-size: 0.8125rem;
  color: var(--color-text-muted);
  margin-bottom: 20px;
}

.plan-cta {
  width: 100%;
  justify-content: center;
  margin-bottom: 22px;
}

.plan-features {
  display: flex;
  flex-direction: column;
  gap: 10px;
  font-size: 0.875rem;
  color: var(--color-text-secondary);
  border-top: 1px solid var(--color-border);
  padding-top: 20px;
}

.plan-features li {
  display: flex;
  gap: 10px;
  align-items: flex-start;
  line-height: 1.5;
}

.plan-features .check {
  color: var(--color-accent);
  font-weight: 700;
  flex-shrink: 0;
  margin-top: 1px;
}

.pricing-footnote {
  margin-top: 32px;
  font-size: 0.875rem;
  color: var(--color-text-muted);
  text-align: center;
  max-width: 720px;
  margin-left: auto;
  margin-right: auto;
  line-height: 1.6;
}
</style>
