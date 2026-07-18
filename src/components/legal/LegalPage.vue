<script setup lang="ts">
import { useScrollReveal } from '@/composables/useScrollReveal'

defineProps<{ title: string; updated: string }>()

useScrollReveal()
</script>

<template>
  <div class="legal-page">
    <section class="page-hero">
      <div class="container">
        <h1 class="page-hero-title fade-in">{{ title }}</h1>
        <p class="page-hero-desc fade-in">{{ updated }}</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="legal-content fade-in">
          <slot />
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.page-hero {
  padding: 160px 0 60px;
  border-bottom: 1px solid var(--color-border);
}

.page-hero-title {
  font-size: clamp(2.5rem, 5vw, 3.5rem);
  font-weight: 800;
  line-height: 1.15;
  letter-spacing: -0.02em;
  margin-bottom: 12px;
}

.page-hero-desc {
  font-size: 1rem;
  color: var(--color-text-muted);
}

.legal-content {
  max-width: 720px;
}

/* Slotted prose is compiled in the parent's scope, so reach it with :deep(). */
.legal-content :deep(h2) {
  font-size: 1.375rem;
  font-weight: 700;
  margin-top: 48px;
  margin-bottom: 16px;
}

.legal-content :deep(h2:first-child) {
  margin-top: 0;
}

.legal-content :deep(h3) {
  font-size: 1.0625rem;
  font-weight: 600;
  margin-top: 24px;
  margin-bottom: 12px;
}

.legal-content :deep(p) {
  font-size: 0.9375rem;
  color: var(--color-text-muted);
  line-height: 1.8;
  margin-bottom: 16px;
}

.legal-content :deep(ul) {
  list-style: none;
  padding: 0;
  margin-bottom: 16px;
}

.legal-content :deep(ul li) {
  font-size: 0.9375rem;
  color: var(--color-text-muted);
  line-height: 1.8;
  padding-left: 20px;
  position: relative;
}

.legal-content :deep(ul li::before) {
  content: '•';
  position: absolute;
  left: 0;
  color: var(--color-accent);
}

.legal-content :deep(address) {
  font-style: normal;
  font-size: 0.9375rem;
  color: var(--color-text-muted);
  line-height: 1.8;
  padding: 20px 24px;
  background: var(--color-bg-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  margin-top: 8px;
}
</style>
