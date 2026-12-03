<script setup lang="ts">
import PageHero from '@/components/shared/PageHero.vue'
import { EcoButton } from 'vue-ecosphere'
</script>

<template>
  <PageHero eyebrow="The Logiforma product suite" centered>
    <template #title>
      Five products.<br />
      <em>One unified platform.</em>
    </template>
    <p class="subhead fade-in">
      Purpose-built apps for the operations that run modern businesses — schools, supply chains,
      people ops and data — connected by a single, intelligent foundation.
    </p>
    <div class="lf-products-hero__actions fade-in">
      <EcoButton to="/contact" variant="primary" icon-end="arrow-right-line">Get a demo</EcoButton>
      <EcoButton to="/pricing" variant="secondary">See pricing</EcoButton>
    </div>
  </PageHero>
</template>

<style scoped>
.lf-products-hero__actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--gap-inline);
  margin-top: var(--sp-32);
}
</style>
