<script setup lang="ts">
import type { ProductDetail } from '@/data/products/types'
import PricingSummaryCard from './PricingSummaryCard.vue'

defineProps<{ products: ProductDetail[] }>()
</script>

<template>
  <section class="section">
    <div class="container">
      <div class="lf-cols lf-cols--2">
        <PricingSummaryCard
          v-for="(p, i) in products"
          :key="p.id"
          :product="p"
          :style="{ transitionDelay: `${i * 0.05}s` }"
        />
      </div>
    </div>
  </section>
</template>
