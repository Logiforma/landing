<script setup lang="ts">
/** A product's icon on an accent-tint disc, for card heads. */
import ProductIcon from '@/components/ProductIcon.vue'

defineProps<{ id: string }>()
</script>

<template>
  <span class="lf-glyph"><ProductIcon :id="id" /></span>
</template>

<style scoped>
.lf-glyph {
  display: inline-grid;
  place-items: center;
  flex-shrink: 0;
  width: 32px;
  height: 32px;
  border-radius: var(--r-sm);
  background: var(--accent-tint);
  color: var(--accent);
  font-size: 17px;
}
</style>
