<script setup lang="ts">
import { EcoBadge, EcoIcon } from 'vue-ecosphere'
import type { ProductDetail } from '@/data/products/types'
import LinkCard from '@/components/shared/LinkCard.vue'

const props = defineProps<{ product: ProductDetail }>()

const startingFrom = (() => {
  const p = props.product
  if (!p.pricing) return 'Custom'
  const yearly = p.pricing.plans.map((pl) => pl.prices.yearly).filter((v): v is number => v != null)
  if (yearly.length === 0) {
    return p.pricing.plans.find((pl) => pl.customLabel)?.customLabel ?? 'Custom'
  }
  const min = Math.min(...yearly)
  return min < 100 ? `$${min}/user · mo` : `$${min.toLocaleString('en-US')}/yr`
})()

const startingPlan = props.product.pricing?.plans[0]?.name ?? ''
</script>

<template>
  <LinkCard :to="`${product.slug}#pricing`" class="fade-in">
    <p class="eyebrow">{{ product.eyebrow }}</p>
    <h2 class="display-3 lf-summary__name">{{ product.name }}</h2>
    <p class="body-sm lf-summary__tagline">{{ product.tagline }}</p>

    <div class="lf-summary__price">
      <span class="eyebrow">From</span>
      <span class="num num--lg">{{ startingFrom }}</span>
      <span v-if="startingPlan" class="caption">· {{ startingPlan }} plan</span>
    </div>
    <p v-if="product.pricing && product.pricing.plans[0]" class="caption">
      {{ product.pricing.plans[0].unit
      }}<template v-if="product.pricing.plans[0].prices.yearly != null"> · billed yearly</template>
    </p>

    <ul v-if="product.pricing" class="body-sm lf-summary__plans">
      <li v-for="plan in product.pricing.plans" :key="plan.name">
        <EcoIcon
          :name="plan.highlighted ? 'checkbox-circle-line' : 'check-line'"
          class="lf-summary__mark"
          :class="{ 'lf-summary__mark--on': plan.highlighted }"
        />
        <b class="lf-summary__plan">{{ plan.name }}</b>
        <EcoBadge
          v-if="plan.badge"
          :tone="plan.highlighted ? 'accent' : 'neutral'"
          class="lf-summary__badge"
        >
          {{ plan.badge }}
        </EcoBadge>
      </li>
    </ul>

    <span class="link lf-summary__more">
      View {{ product.name }} pricing <EcoIcon name="arrow-right-line" class="arr" />
    </span>
  </LinkCard>
</template>

<style scoped>
.lf-summary__name {
  margin-top: var(--sp-12);
}

.lf-summary__tagline {
  margin-top: var(--sp-6);
}

.lf-summary__price {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: var(--sp-8);
  margin: var(--sp-20) 0 var(--sp-4);
}

.lf-summary__plans {
  display: flex;
  flex-direction: column;
  gap: var(--sp-8);
  margin: var(--sp-16) 0 var(--sp-20);
  padding-top: var(--sp-16);
  border-top: 1px solid var(--border);
}

.lf-summary__plans li {
  display: flex;
  align-items: center;
  gap: var(--sp-8);
}

.lf-summary__mark {
  color: var(--text-muted);
}

.lf-summary__mark--on {
  color: var(--accent);
}

.lf-summary__plan {
  color: var(--text-primary);
}

.lf-summary__badge {
  margin-left: auto;
}

.lf-summary__more {
  align-self: flex-start;
  margin-top: auto;
}
</style>
