<script setup lang="ts">
import type { ProductDetail } from '@/data/products/types'
import RouteButton from '@/components/shared/RouteButton.vue'
import { productIcon } from '@/components/productIcons'

defineProps<{ products: ProductDetail[] }>()
</script>

<template>
  <div class="lf-hero-chips">
    <RouteButton
      v-for="p in products"
      :key="p.id"
      :to="p.slug"
      variant="secondary"
      size="sm"
      :icon="productIcon(p.id)"
    >
      {{ p.name }}
    </RouteButton>
  </div>
</template>

<style scoped>
.lf-hero-chips {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--gap-inline);
}
</style>
