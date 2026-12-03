<script setup lang="ts">
/** The closing call to action: a centred card with a heading, a line and its buttons. */
import { EcoCard } from 'vue-ecosphere'

defineProps<{ title?: string }>()
</script>

<template>
  <EcoCard class="lf-cta">
    <h2 class="display-2">
      <slot name="title">{{ title }}</slot>
    </h2>
    <p v-if="$slots.default" class="subhead lf-cta__lede"><slot /></p>
    <div class="lf-cta__actions"><slot name="actions" /></div>
  </EcoCard>
</template>

<style scoped>
.lf-cta {
  padding: var(--sp-40) var(--sp-24);
  text-align: center;
}

.lf-cta__lede {
  margin: var(--sp-12) auto 0;
}

.lf-cta__actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--gap-inline);
  margin-top: var(--sp-24);
}
</style>
