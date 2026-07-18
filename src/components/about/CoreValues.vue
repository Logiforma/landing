<script setup lang="ts">
const values = [
  { title: 'Innovation', desc: 'Leveraging AI and modern engineering to drive real transformation.' },
  { title: 'Customer-centricity', desc: 'Designing solutions around real workflows, not generic templates.' },
  { title: 'Integrity & security', desc: 'GDPR and DPDP-aligned practices baked into every product.' },
  { title: 'Scalability', desc: 'Systems that grow with your business — through 20x demand spikes and beyond.' },
  { title: 'Efficiency', desc: 'Measurable cost savings and productivity improvements you can defend.' },
]
</script>

<template>
  <section class="section values">
    <div class="container">
      <header class="section-header fade-in">
        <span class="section-label">Core Values</span>
        <h2 class="section-title">What drives us.</h2>
      </header>
      <div class="values-grid">
        <article
          v-for="(v, i) in values"
          :key="v.title"
          class="value-card fade-in"
          :style="{ transitionDelay: `${i * 0.06}s` }"
        >
          <span class="value-num">{{ String(i + 1).padStart(2, '0') }}</span>
          <h3 class="value-title">{{ v.title }}</h3>
          <p class="value-desc">{{ v.desc }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.values { background: var(--color-bg-soft); }

.section-header {
  text-align: center;
  max-width: 640px;
  margin: 0 auto 48px;
}

.values-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 16px;
}

.value-card {
  padding: 28px;
  background: var(--color-white);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  transition: all var(--transition);
}

.value-card:hover {
  border-color: var(--color-border-strong);
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
}

.value-num {
  display: inline-block;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--color-accent);
  margin-bottom: 14px;
}

.value-title {
  font-size: 1.0625rem;
  font-weight: 700;
  color: var(--color-text);
  margin-bottom: 6px;
}

.value-desc {
  font-size: 0.875rem;
  color: var(--color-text-muted);
  line-height: 1.6;
}
</style>
