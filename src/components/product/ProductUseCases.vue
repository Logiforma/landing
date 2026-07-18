<script setup lang="ts">
defineProps<{ name: string; useCases: { title: string; desc: string }[] }>()
</script>

<template>
  <section class="section use-cases">
    <div class="container">
      <header class="section-header fade-in">
        <span class="section-label">Built for</span>
        <h2 class="section-title">Who runs on {{ name }}.</h2>
      </header>

      <div class="use-case-grid">
        <div
          v-for="(uc, i) in useCases"
          :key="uc.title"
          class="use-case-card fade-in"
          :style="{ transitionDelay: `${i * 0.06}s` }"
        >
          <h3>{{ uc.title }}</h3>
          <p>{{ uc.desc }}</p>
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

.use-cases { background: var(--color-bg-soft); }

.use-case-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 16px;
}

.use-case-card {
  padding: 28px;
  background: var(--color-white);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  transition: all var(--transition);
}

.use-case-card:hover {
  border-color: var(--color-border-strong);
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
}

.use-case-card h3 {
  font-size: 1.0625rem;
  font-weight: 700;
  color: var(--color-text);
  margin-bottom: 8px;
}

.use-case-card p {
  font-size: 0.9rem;
  color: var(--color-text-muted);
  line-height: 1.65;
}
</style>
