<script setup lang="ts">
/** A resting card with an optional number or glyph, a display-3 title and a short text. */
import { EcoCard, EcoIcon, type IconName } from 'vue-ecosphere'

defineProps<{ title?: string; num?: string; icon?: IconName }>()
</script>

<template>
  <EcoCard class="lf-feature">
    <p v-if="num" class="num lf-feature__mark">{{ num }}</p>
    <EcoIcon v-else-if="icon" :name="icon" class="lf-feature__mark lf-feature__icon" />
    <h3 v-if="title" class="display-3">{{ title }}</h3>
    <p class="body-sm lf-feature__text"><slot /></p>
  </EcoCard>
</template>

<style scoped>
.lf-feature__mark {
  margin-bottom: var(--sp-12);
  color: var(--accent);
}

.lf-feature__icon {
  font-size: 20px;
}

.lf-feature__text {
  margin-top: var(--sp-8);
}

.lf-feature__mark + .lf-feature__text {
  margin-top: 0;
}
</style>
