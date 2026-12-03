<script setup lang="ts">
import { useScrollReveal } from '@/composables/useScrollReveal'
import PageHero from '@/components/shared/PageHero.vue'

defineProps<{ title: string; updated: string }>()

useScrollReveal()
</script>

<template>
  <div class="legal-page">
    <PageHero :title="title">
      <p class="subhead fade-in">{{ updated }}</p>
    </PageHero>
    <section class="section">
      <div class="container">
        <div class="lf-legal fade-in">
          <slot />
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.lf-legal {
  max-width: 720px;
}

/* Slotted prose is compiled in the parent's scope, so reach it with :deep(). */
.lf-legal :deep(h2) {
  margin: var(--sp-40) 0 var(--sp-16);
  font: var(--text-display-3);
  color: var(--text-primary);
}

.lf-legal :deep(h2:first-child) {
  margin-top: 0;
}

.lf-legal :deep(h3) {
  margin: var(--sp-24) 0 var(--sp-12);
  font: var(--text-body);
  font-weight: 500;
  color: var(--text-primary);
}

.lf-legal :deep(p),
.lf-legal :deep(ul li) {
  font: var(--text-body);
  color: var(--text-secondary);
}

.lf-legal :deep(p),
.lf-legal :deep(ul) {
  margin-bottom: var(--sp-16);
}

.lf-legal :deep(ul li) {
  position: relative;
  padding-left: var(--sp-20);
}

.lf-legal :deep(ul li + li) {
  margin-top: var(--sp-4);
}

.lf-legal :deep(ul li::before) {
  content: '•';
  position: absolute;
  left: 0;
  color: var(--accent);
}

.lf-legal :deep(address) {
  margin-top: var(--sp-8);
  padding: var(--sp-20) var(--sp-24);
  font: var(--text-body);
  font-style: normal;
  color: var(--text-secondary);
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--r-md);
}
</style>
