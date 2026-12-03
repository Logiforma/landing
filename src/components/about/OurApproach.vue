<script setup lang="ts">
import SectionHeader from '@/components/shared/SectionHeader.vue'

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
      <div class="lf-two-col">
        <div class="fade-in">
          <SectionHeader eyebrow="Our Approach" title="Process-first methodology." align="start" />
          <p class="body">
            We understand your business before writing a line of code. The result: solutions that
            are technically robust and practically effective.
          </p>
        </div>
        <ol class="lf-approach fade-in">
          <li v-for="(step, i) in approach" :key="i" class="body lf-approach__item">
            <span class="num lf-approach__num">{{ i + 1 }}</span>
            <span>{{ step }}</span>
          </li>
        </ol>
      </div>
    </div>
  </section>
</template>

<style scoped>
.lf-two-col {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--sp-56);
  align-items: start;
}

.lf-approach {
  display: flex;
  flex-direction: column;
  gap: var(--sp-12);
}

.lf-approach__item {
  display: flex;
  align-items: center;
  gap: var(--sp-16);
  padding: var(--sp-16) var(--sp-20);
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--r-md);
  box-shadow: var(--el-rest);
}

.lf-approach__num {
  display: inline-grid;
  place-items: center;
  flex-shrink: 0;
  width: 30px;
  height: 30px;
  border-radius: var(--r-pill);
  background: var(--accent-tint);
  color: var(--accent);
}

@media (max-width: 880px) {
  .lf-two-col {
    grid-template-columns: 1fr;
    gap: var(--sp-40);
  }
}
</style>
