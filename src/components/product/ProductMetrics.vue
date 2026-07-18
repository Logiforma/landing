<script setup lang="ts">
defineProps<{ metrics: { value: string; label: string }[] }>()
</script>

<template>
  <section class="metrics">
    <div class="container">
      <div class="metrics-grid">
        <div v-for="m in metrics" :key="m.label" class="metric fade-in">
          <span class="metric-value">{{ m.value }}</span>
          <span class="metric-label">{{ m.label }}</span>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.metrics {
  padding: 0;
  position: relative;
  margin-top: -40px;
}

.metrics-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 1px;
  background: var(--color-border);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  overflow: hidden;
  box-shadow: var(--shadow-md);
}

.metric {
  background: var(--color-white);
  padding: 28px 20px;
  text-align: center;
}

.metric-value {
  display: block;
  font-size: clamp(1.5rem, 3vw, 2rem);
  font-weight: 800;
  letter-spacing: -0.025em;
  color: var(--color-text);
  margin-bottom: 6px;
}

.metric-label {
  font-size: 0.8125rem;
  color: var(--color-text-muted);
}
</style>
