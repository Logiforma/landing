<script setup lang="ts">
const stats = [
  { value: '$8K+', label: 'Monthly savings per client' },
  { value: '90%', label: 'Reduction in labor hours' },
  { value: '20x', label: 'Seasonal demand handled' },
  { value: '24/7', label: 'Enterprise-grade support' },
]
</script>

<template>
  <section class="stats">
    <div class="container">
      <div class="stats-grid">
        <div v-for="stat in stats" :key="stat.label" class="stat fade-in">
          <span class="stat-value">{{ stat.value }}</span>
          <span class="stat-label">{{ stat.label }}</span>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.stats {
  padding: 56px 0;
  background: var(--color-bg-soft);
  border-top: 1px solid var(--color-border);
  border-bottom: 1px solid var(--color-border);
  position: relative;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1px;
  background: var(--color-border);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  overflow: hidden;
  box-shadow: var(--shadow-md);
}

.stat {
  background: var(--color-white);
  padding: 28px 20px;
  text-align: center;
}

.stat-value {
  display: block;
  font-size: clamp(1.5rem, 3vw, 2rem);
  font-weight: 800;
  letter-spacing: -0.025em;
  color: var(--color-text);
  margin-bottom: 6px;
}

.stat-label {
  font-size: 0.8125rem;
  color: var(--color-text-muted);
}

@media (max-width: 880px) {
  .stats-grid { grid-template-columns: repeat(2, 1fr); }
  .stat:nth-child(1), .stat:nth-child(2) { border-bottom: 1px solid var(--color-border); }
}
</style>
