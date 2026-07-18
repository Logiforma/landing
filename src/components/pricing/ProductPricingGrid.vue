<script setup lang="ts">
import type { ProductDetail } from '@/data/products/types'
import PricingSummaryCard from './PricingSummaryCard.vue'

defineProps<{ products: ProductDetail[] }>()
</script>

<template>
  <section class="section">
    <div class="container">
      <div class="product-pricing-grid">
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

<style scoped>
.product-pricing-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

@media (max-width: 880px) {
  .product-pricing-grid { grid-template-columns: 1fr; }
}
</style>
