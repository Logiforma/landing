<script setup lang="ts">
/** A whole card that is one link: EcoCard rendered through RouterLink. */
import type { RouteLocationRaw } from 'vue-router'
import { EcoCard } from 'vue-ecosphere'

defineProps<{ to: RouteLocationRaw }>()
</script>

<template>
  <EcoCard tag="RouterLink" :to="to" class="lf-link-card">
    <div class="lf-link-card__in"><slot /></div>
  </EcoCard>
</template>

<style scoped>
.lf-link-card:hover {
  border-color: var(--border-strong);
}

.lf-link-card__in {
  display: flex;
  flex-direction: column;
  height: 100%;
}
</style>
