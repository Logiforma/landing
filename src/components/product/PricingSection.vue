<script setup lang="ts">
import { computed, ref } from 'vue'
import type { ProductDetail } from '@/data/products/types'
import PlanCard from './PlanCard.vue'

const props = defineProps<{ product: ProductDetail }>()

type BillingCycle = 'monthly' | 'quarterly' | 'yearly'
const billingCycle = ref<BillingCycle>('yearly')

const cycleOptions: { value: BillingCycle; label: string; suffix: string; hint?: string }[] = [
  { value: 'monthly', label: 'Monthly', suffix: '/mo' },
  { value: 'quarterly', label: 'Quarterly', suffix: '/qtr' },
  { value: 'yearly', label: 'Yearly', suffix: '/yr', hint: 'Best value' },
]

const hasNumericPricing = computed(() =>
  !!props.product.pricing?.plans.some(
    (pl) => pl.prices.monthly != null || pl.prices.quarterly != null || pl.prices.yearly != null,
  ),
)

const currentSuffix = computed(
  () => cycleOptions.find((c) => c.value === billingCycle.value)?.suffix ?? '',
)
</script>

<template>
  <section v-if="product.pricing" id="pricing" class="section pricing">
    <div class="container">
      <header class="section-header fade-in">
        <span class="section-label">Pricing</span>
        <h2 class="section-title">{{ product.name }} pricing.</h2>
        <p v-if="product.pricing.intro" class="section-subtitle">{{ product.pricing.intro }}</p>
      </header>

      <div v-if="hasNumericPricing" class="cycle-toggle fade-in" role="tablist" aria-label="Billing cycle">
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
        <PlanCard
          v-for="(plan, i) in product.pricing.plans"
          :key="plan.name"
          :plan="plan"
          :cycle="billingCycle"
          :suffix="currentSuffix"
          class="fade-in"
          :style="{ transitionDelay: `${i * 0.06}s` }"
        />
      </div>

      <p v-if="product.pricing.footnote" class="pricing-footnote fade-in">
        {{ product.pricing.footnote }}
      </p>
    </div>
  </section>
</template>

<style scoped>
.section-header {
  text-align: center;
  max-width: 720px;
  margin: 0 auto 48px;
}
.section-header .section-subtitle { margin: 0 auto; }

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

@media (max-width: 880px) {
  .plans-grid { grid-template-columns: 1fr; }
}

@media (max-width: 560px) {
  .cycle-toggle { flex-wrap: wrap; }
}
</style>
