<script setup lang="ts">
/** A one-line call to action: heading and sentence on the left, one action on the right. */
import { EcoCard } from 'vue-ecosphere'

defineProps<{ title: string }>()
</script>

<template>
  <EcoCard>
    <div class="lf-cta-row">
      <div>
        <h3 class="display-3">{{ title }}</h3>
        <p class="body-sm lf-cta-row__text"><slot /></p>
      </div>
      <slot name="action" />
    </div>
  </EcoCard>
</template>

<style scoped>
.lf-cta-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: var(--sp-24);
  padding: var(--sp-12) var(--sp-8);
}

.lf-cta-row__text {
  margin-top: var(--sp-6);
}

@media (max-width: 880px) {
  .lf-cta-row {
    flex-direction: column;
    text-align: center;
  }

  .lf-cta-row__text {
    margin-inline: auto;
  }
}
</style>
