<script setup lang="ts">
/**
 * The top of a page: the aurora background, an eyebrow, the page's one display-1 heading and
 * whatever follows it (lede, actions). `centered` is the large landing variant.
 */
import { EcoAuroraBackground } from 'vue-ecosphere'

withDefaults(defineProps<{ eyebrow?: string; title?: string; centered?: boolean }>(), {
  centered: false,
})
</script>

<template>
  <section class="lf-page-hero" :class="{ 'lf-page-hero--center': centered }">
    <EcoAuroraBackground :veil="centered ? 0.55 : 0.8" />
    <div class="container lf-page-hero__in">
      <slot name="top" />
      <p v-if="eyebrow" class="eyebrow fade-in">{{ eyebrow }}</p>
      <h1 class="display-1 lf-page-hero__title fade-in">
        <slot name="title">{{ title }}</slot>
      </h1>
      <slot />
    </div>
  </section>
</template>

<style scoped>
.lf-page-hero {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  padding: calc(var(--topbar-h) + var(--sp-80)) 0 var(--sp-56);
  border-bottom: 1px solid var(--border);
}

.lf-page-hero__in {
  position: relative;
}

.lf-page-hero__title {
  margin-top: var(--sp-16);
}

.lf-page-hero__in > :slotted(.subhead) {
  margin-top: var(--sp-16);
}

.lf-page-hero--center {
  padding: calc(var(--topbar-h) + var(--sp-80) + var(--sp-24)) 0 var(--sp-80);
  border-bottom: 0;
}

.lf-page-hero--center .lf-page-hero__in {
  max-width: 900px;
  text-align: center;
}

.lf-page-hero--center :slotted(.subhead) {
  margin-inline: auto;
}

@media (max-width: 560px) {
  .lf-page-hero {
    padding-top: calc(var(--topbar-h) + var(--sp-40));
  }
}
</style>
