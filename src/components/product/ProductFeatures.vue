<script setup lang="ts">
import type { ProductFeature } from '@/data/products/types'
import SectionHeader from '@/components/shared/SectionHeader.vue'

defineProps<{ features: ProductFeature[] }>()
</script>

<template>
  <section class="section">
    <div class="container">
      <SectionHeader
        eyebrow="Capabilities"
        title="Everything you need, in one place."
        class="fade-in"
      >
        A complete set of capabilities — built for the way teams actually work.
      </SectionHeader>

      <div class="lf-cols lf-cols--3 lf-features">
        <div
          v-for="(f, i) in features"
          :key="f.title"
          class="lf-feature-item fade-in"
          :style="{ transitionDelay: `${(i % 3) * 0.05}s` }"
        >
          <h3 class="display-3">{{ f.title }}</h3>
          <p class="body-sm lf-feature-item__text">{{ f.desc }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.lf-features {
  gap: var(--sp-32);
}

.lf-feature-item {
  position: relative;
  padding-top: var(--sp-16);
}

.lf-feature-item::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: var(--sp-24);
  height: 2px;
  border-radius: var(--r-pill);
  background: var(--accent);
}

.lf-feature-item__text {
  margin-top: var(--sp-8);
}
</style>
