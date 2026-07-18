<script setup lang="ts">
import { RouterLink } from 'vue-router'
import type { ProductDetail } from '@/data/products/types'

const props = defineProps<{ product: ProductDetail }>()

const startingFrom = (() => {
  const p = props.product
  if (!p.pricing) return 'Custom'
  const yearly = p.pricing.plans
    .map((pl) => pl.prices.yearly)
    .filter((v): v is number => v != null)
  if (yearly.length === 0) {
    return p.pricing.plans.find((pl) => pl.customLabel)?.customLabel ?? 'Custom'
  }
  const min = Math.min(...yearly)
  return min < 100 ? `$${min}/user · mo` : `$${min.toLocaleString('en-US')}/yr`
})()

const startingPlan = props.product.pricing?.plans[0]?.name ?? ''
</script>

<template>
  <RouterLink :to="`${product.slug}#pricing`" class="product-pricing-card fade-in">
    <span class="product-eyebrow">{{ product.eyebrow }}</span>
    <h2 class="product-name">{{ product.name }}</h2>
    <p class="product-tagline">{{ product.tagline }}</p>

    <div class="price-block">
      <span class="price-from">From</span>
      <span class="price-amount">{{ startingFrom }}</span>
      <span v-if="startingPlan" class="price-plan">· {{ startingPlan }} plan</span>
    </div>

    <p v-if="product.pricing && product.pricing.plans[0]" class="price-unit">
      {{ product.pricing.plans[0].unit
      }}<template v-if="product.pricing.plans[0].prices.yearly != null"> · billed yearly</template>
    </p>

    <ul v-if="product.pricing" class="plan-list">
      <li v-for="plan in product.pricing.plans" :key="plan.name">
        <span class="dot" :class="{ accent: plan.highlighted }" aria-hidden="true"></span>
        <span class="plan-list-name">{{ plan.name }}</span>
        <span v-if="plan.badge" class="plan-list-badge">{{ plan.badge }}</span>
      </li>
    </ul>

    <span class="product-link">
      View {{ product.name }} pricing <span aria-hidden="true">→</span>
    </span>
  </RouterLink>
</template>

<style scoped>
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
</style>
