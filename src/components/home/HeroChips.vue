<script setup lang="ts">
import type { ProductDetail } from '@/data/products/types'
import { EcoButton } from 'vue-ecosphere'
import { productIcon } from '@/components/productIcons'

defineProps<{ products: ProductDetail[] }>()
</script>

<template>
  <div class="lf-hero-chips">
    <EcoButton
      v-for="p in products"
      :key="p.id"
      :to="p.slug"
      variant="secondary"
      size="sm"
      :icon="productIcon(p.id)"
    >
      {{ p.name }}
    </EcoButton>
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
