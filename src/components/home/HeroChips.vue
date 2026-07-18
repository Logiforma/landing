<script setup lang="ts">
import { RouterLink } from 'vue-router'
import type { ProductDetail } from '@/data/products/types'
import ProductIcon from '@/components/ProductIcon.vue'

defineProps<{ products: ProductDetail[] }>()
</script>

<template>
  <div class="hero-products">
    <RouterLink
      v-for="p in products"
      :key="p.id"
      :to="p.slug"
      class="hero-chip"
      :style="{ '--c': p.accent, '--cs': p.accentSoft }"
    >
      <span class="hero-chip-glyph"><ProductIcon :id="p.id" /></span>
      <span class="hero-chip-label">{{ p.name }}</span>
    </RouterLink>
  </div>
</template>

<style scoped>
.hero-products {
  display: flex;
  gap: 10px;
  justify-content: center;
  flex-wrap: wrap;
}

.hero-chip {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 14px 6px 6px;
  background: var(--cs);
  border: 1px solid color-mix(in srgb, var(--c) 22%, transparent);
  border-radius: var(--radius-pill);
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--c);
  transition: all 0.2s ease;
  text-decoration: none;
}

.hero-chip:hover {
  background: var(--c);
  color: #fff;
  transform: translateY(-2px);
  box-shadow: 0 6px 18px color-mix(in srgb, var(--c) 28%, transparent);
}

.hero-chip-glyph {
  width: 26px;
  height: 26px;
  border-radius: 50%;
  background: var(--c);
  color: #fff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 6px;
  flex-shrink: 0;
}

.hero-chip:hover .hero-chip-glyph {
  background: rgba(255, 255, 255, 0.25);
}

.hero-chip-label {
  font-size: 0.875rem;
  font-weight: 600;
}
</style>
