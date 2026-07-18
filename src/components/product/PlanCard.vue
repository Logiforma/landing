<script setup lang="ts">
import { RouterLink } from 'vue-router'
import type { PricingPlan } from '@/data/products/types'

type BillingCycle = 'monthly' | 'quarterly' | 'yearly'

const props = defineProps<{ plan: PricingPlan; cycle: BillingCycle; suffix: string }>()

function formatPrice(n: number): string {
  if (n < 100 && !Number.isInteger(n)) return `$${n.toFixed(2)}`
  if (n < 100) return `$${n}`
  return `$${n.toLocaleString('en-US')}`
}

const price = () => props.plan.prices[props.cycle]
</script>

<template>
  <div :class="['plan-card', { highlighted: plan.highlighted }]">
    <div class="plan-head">
      <h3 class="plan-name">{{ plan.name }}</h3>
      <span v-if="plan.badge" class="plan-badge">{{ plan.badge }}</span>
    </div>
    <p class="plan-desc">{{ plan.description }}</p>

    <div class="plan-price">
      <template v-if="price() != null">
        <span class="price-amount">{{ formatPrice(price() as number) }}</span>
        <span class="price-suffix">{{ suffix }}</span>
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
</template>

<style scoped>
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
</style>
