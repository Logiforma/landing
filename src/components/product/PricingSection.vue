<script setup lang="ts">
import { computed, ref } from 'vue'
import { EcoSegmented } from 'vue-ecosphere'
import type { ProductDetail } from '@/data/products/types'
import SectionHeader from '@/components/shared/SectionHeader.vue'
import PlanCard from './PlanCard.vue'

const props = defineProps<{ product: ProductDetail }>()

type BillingCycle = 'monthly' | 'quarterly' | 'yearly'
const billingCycle = ref<BillingCycle | null>('yearly')

const cycleOptions: { value: BillingCycle; label: string; suffix: string }[] = [
  { value: 'monthly', label: 'Monthly', suffix: '/mo' },
  { value: 'quarterly', label: 'Quarterly', suffix: '/qtr' },
  { value: 'yearly', label: 'Yearly · Best value', suffix: '/yr' },
]

const hasNumericPricing = computed(
  () =>
    !!props.product.pricing?.plans.some(
      (pl) => pl.prices.monthly != null || pl.prices.quarterly != null || pl.prices.yearly != null,
    ),
)

const cycle = computed<BillingCycle>(() => billingCycle.value ?? 'yearly')

const currentSuffix = computed(
  () => cycleOptions.find((c) => c.value === cycle.value)?.suffix ?? '',
)
</script>

<template>
  <section v-if="product.pricing" id="pricing" class="section section--band">
    <div class="container">
      <SectionHeader
        eyebrow="Pricing"
        :title="`${product.name} pricing.`"
        :lede="product.pricing.intro"
        class="fade-in"
      />

      <div v-if="hasNumericPricing" class="lf-cycle fade-in">
        <EcoSegmented v-model="billingCycle" :options="cycleOptions" label="Billing cycle" />
      </div>

      <div class="lf-plans">
        <PlanCard
          v-for="(plan, i) in product.pricing.plans"
          :key="plan.name"
          :plan="plan"
          :cycle="cycle"
          :suffix="currentSuffix"
          :signup="product.signup"
          class="fade-in"
          :style="{ transitionDelay: `${i * 0.06}s` }"
        />
      </div>

      <p v-if="product.pricing.footnote" class="body-sm lf-plans__note fade-in">
        {{ product.pricing.footnote }}
      </p>
    </div>
  </section>
</template>

<style scoped>
.lf-cycle {
  display: flex;
  justify-content: center;
  margin-bottom: var(--sp-32);
}

.lf-plans {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: var(--gap-card);
  align-items: stretch;
}

.lf-plans__note {
  max-width: 720px;
  margin: var(--sp-32) auto 0;
  text-align: center;
}

@media (max-width: 880px) {
  .lf-plans {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
