<script setup lang="ts">
import { RouterLink } from 'vue-router'
import type { ProductDetail } from '@/data/products/types'

defineProps<{ products: ProductDetail[] }>()
</script>

<template>
  <section class="section others">
    <div class="container">
      <header class="section-header fade-in">
        <span class="section-label">Also on Logiforma</span>
        <h2 class="section-title">Explore the rest of the platform.</h2>
      </header>

      <div class="other-grid">
        <RouterLink
          v-for="(p, i) in products"
          :key="p.id"
          :to="p.slug"
          class="other-card fade-in"
          :style="{ transitionDelay: `${i * 0.05}s` }"
        >
          <span class="other-eyebrow">{{ p.eyebrow }}</span>
          <h3 class="other-name">{{ p.name }}</h3>
          <p class="other-tagline">{{ p.tagline }}</p>
          <span class="other-link">Learn more <span aria-hidden="true">→</span></span>
        </RouterLink>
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

.other-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

.other-card {
  display: flex;
  flex-direction: column;
  padding: 28px;
  background: var(--color-white);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  transition: all var(--transition);
}

.other-card:hover {
  border-color: var(--color-border-strong);
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
}

.other-eyebrow {
  font-size: 0.7rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: var(--color-accent);
  margin-bottom: 10px;
}

.other-name {
  font-size: 1.25rem;
  font-weight: 700;
  letter-spacing: -0.015em;
  color: var(--color-text);
  margin-bottom: 6px;
}

.other-tagline {
  font-size: 0.9rem;
  color: var(--color-text-muted);
  line-height: 1.6;
  margin-bottom: 18px;
  flex: 1;
}

.other-link {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--color-accent);
  display: inline-flex;
  align-items: center;
  gap: 4px;
  transition: gap var(--transition);
}

.other-card:hover .other-link { gap: 8px; }

@media (max-width: 880px) {
  .other-grid { grid-template-columns: 1fr; }
}
</style>
