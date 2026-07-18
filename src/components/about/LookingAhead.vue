<script setup lang="ts">
const goals = [
  'Expanding AI-driven analytics and predictive intelligence.',
  'Strengthening integrations across emerging technologies.',
  'Scaling our presence across new industries and markets.',
]
</script>

<template>
  <section class="section future">
    <div class="container">
      <header class="section-header fade-in">
        <span class="section-label">Looking Ahead</span>
        <h2 class="section-title">Strategic direction.</h2>
        <p class="section-subtitle">
          We continuously enhance our platform to stay ahead of the evolving enterprise landscape.
        </p>
      </header>
      <div class="goals-grid">
        <div
          v-for="(goal, i) in goals"
          :key="i"
          class="goal-card fade-in"
          :style="{ transitionDelay: `${i * 0.08}s` }"
        >
          <span class="goal-arrow" aria-hidden="true">→</span>
          <p>{{ goal }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.future { background: var(--color-bg-soft); }

.section-header {
  text-align: center;
  max-width: 640px;
  margin: 0 auto 48px;
}
.section-header .section-subtitle { margin: 0 auto; }

.goals-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

.goal-card {
  padding: 28px;
  background: var(--color-white);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  transition: all var(--transition);
}

.goal-card:hover {
  border-color: var(--color-border-strong);
  box-shadow: var(--shadow-md);
}

.goal-arrow {
  display: block;
  color: var(--color-accent);
  font-size: 1.25rem;
  font-weight: 700;
  margin-bottom: 10px;
}

.goal-card p {
  font-size: 0.95rem;
  color: var(--color-text-secondary);
  line-height: 1.6;
}

@media (max-width: 880px) {
  .goals-grid { grid-template-columns: 1fr; }
}
</style>
