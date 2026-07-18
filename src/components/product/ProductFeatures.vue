<script setup lang="ts">
import type { ProductFeature } from '@/data/products/types'

defineProps<{ features: ProductFeature[] }>()
</script>

<template>
  <section class="section features">
    <div class="container">
      <header class="section-header fade-in">
        <span class="section-label">Capabilities</span>
        <h2 class="section-title">Everything you need, in one place.</h2>
        <p class="section-subtitle">
          A complete set of capabilities — built for the way teams actually work.
        </p>
      </header>

      <div class="feature-grid">
        <div
          v-for="(f, i) in features"
          :key="f.title"
          class="feature-item fade-in"
          :style="{ transitionDelay: `${(i % 3) * 0.05}s` }"
        >
          <h3 class="feature-title">{{ f.title }}</h3>
          <p class="feature-desc">{{ f.desc }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.section-header {
  text-align: center;
  max-width: 720px;
  margin: 0 auto 48px;
}
.section-header .section-subtitle { margin: 0 auto; }

.feature-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 36px 32px;
}

.feature-item {
  position: relative;
  padding-top: 14px;
}

.feature-item::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 28px;
  height: 2px;
  background: var(--color-accent);
  border-radius: 2px;
}

.feature-title {
  font-size: 1.0625rem;
  font-weight: 700;
  color: var(--color-text);
  margin-bottom: 6px;
}

.feature-desc {
  font-size: 0.9rem;
  color: var(--color-text-muted);
  line-height: 1.65;
}

@media (max-width: 880px) {
  .feature-grid { grid-template-columns: repeat(2, 1fr); }
}

@media (max-width: 560px) {
  .feature-grid { grid-template-columns: 1fr; gap: 24px; }
}
</style>
