<script setup lang="ts">
const approach = [
  'Map your existing business workflows.',
  'Identify inefficiencies and bottlenecks.',
  'Design optimized workflows aligned with real operations.',
  'Deliver dashboards focused on the KPIs that matter.',
]
</script>

<template>
  <section class="section">
    <div class="container">
      <div class="two-col">
        <div class="col-content fade-in">
          <span class="section-label">Our Approach</span>
          <h2 class="section-title">Process-first methodology.</h2>
          <p class="body-text">
            We understand your business before writing a line of code. The result: solutions
            that are technically robust and practically effective.
          </p>
        </div>
        <div class="col-content fade-in">
          <ol class="approach-list">
            <li v-for="(step, i) in approach" :key="i" class="approach-item">
              <span class="approach-num">{{ i + 1 }}</span>
              <span>{{ step }}</span>
            </li>
          </ol>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.two-col {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 64px;
  align-items: start;
}

.body-text {
  font-size: 1rem;
  color: var(--color-text-muted);
  line-height: 1.75;
  margin-bottom: 16px;
}

.approach-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.approach-item {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 18px 22px;
  background: var(--color-white);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  font-size: 0.95rem;
  color: var(--color-text-secondary);
}

.approach-num {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: var(--color-accent-soft);
  color: var(--color-accent);
  font-size: 0.8125rem;
  font-weight: 700;
  flex-shrink: 0;
}

@media (max-width: 880px) {
  .two-col { grid-template-columns: 1fr; gap: 40px; }
}
</style>
