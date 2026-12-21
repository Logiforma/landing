<script setup lang="ts">
import { computed } from 'vue'
import { EcoPlanCard, EcoButton } from 'vue-ecosphere'
import type { PricingPlan } from '@/data/products/types'
import { signupUrl } from '@/data/links'

type BillingCycle = 'monthly' | 'quarterly' | 'yearly'

const props = defineProps<{ plan: PricingPlan; cycle: BillingCycle; suffix: string; signup?: string }>()

function formatPrice(n: number): string {
  if (n < 100 && !Number.isInteger(n)) return `$${n.toFixed(2)}`
  if (n < 100) return `$${n}`
  return `$${n.toLocaleString('en-US')}`
}

const amount = computed(() => props.plan.prices[props.cycle])

// EcoPlanCard has one eyebrow and one period line, so the badge joins the name and the unit
// joins the billing suffix.
const eyebrow = computed(() =>
  props.plan.badge ? `${props.plan.name} · ${props.plan.badge}` : props.plan.name,
)
const price = computed(() =>
  amount.value != null ? formatPrice(amount.value) : props.plan.customLabel || 'Custom',
)
const period = computed(() =>
  amount.value != null ? `${props.suffix} · ${props.plan.unit}` : props.plan.unit,
)
</script>

<template>
  <EcoPlanCard
    :eyebrow="eyebrow"
    :title="plan.description"
    :price="price"
    :period="period"
    :features="plan.features"
    :picked="plan.highlighted"
  >
    <template #action>
      <EcoButton
        v-if="signup"
        :href="signupUrl(signup)"
        :variant="plan.highlighted ? 'primary' : 'secondary'"
        wide
      >
        Start a project
      </EcoButton>
      <EcoButton v-else to="/contact" :variant="plan.highlighted ? 'primary' : 'secondary'" wide>
        {{ plan.ctaLabel || 'Get started' }}
      </EcoButton>
    </template>
  </EcoPlanCard>
</template>
