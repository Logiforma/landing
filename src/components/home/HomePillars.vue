<script setup lang="ts">
const pillars = [
  {
    title: 'Connected applications',
    desc: 'Every tool in your enterprise communicates seamlessly — no brittle middleware, no custom glue code.',
  },
  {
    title: 'Intelligent automation',
    desc: 'Streamline repetitive tasks and free your teams with AI-driven, workflow-aware automation.',
  },
  {
    title: 'Reliable data pipelines',
    desc: 'Clean, real-time information flowing across your business from one unified data layer.',
  },
]
</script>

<template>
  <section class="pillars section">
    <div class="container">
      <header class="section-header fade-in">
        <span class="section-label">Why Logiforma</span>
        <h2 class="section-title">Built on three pillars.</h2>
        <p class="section-subtitle">
          We engineer for reliability, performance and clarity — so your team can focus on the work that matters.
        </p>
      </header>
      <div class="pillar-grid">
        <article
          v-for="(p, i) in pillars"
          :key="p.title"
          class="pillar-card fade-in"
          :style="{ transitionDelay: `${i * 0.08}s` }"
        >
          <span class="pillar-num">0{{ i + 1 }}</span>
          <h3 class="pillar-title">{{ p.title }}</h3>
          <p class="pillar-desc">{{ p.desc }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.section-header {
  text-align: center;
  max-width: 720px;
  margin: 0 auto 56px;
}
.section-header .section-subtitle { margin: 0 auto; }

.pillars { background: var(--color-bg-soft); }

.pillar-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.pillar-card {
  padding: 32px 28px;
  background: var(--color-white);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  transition: border-color var(--transition), transform var(--transition);
}

.pillar-card:hover {
  border-color: var(--color-border-strong);
  transform: translateY(-2px);
}

.pillar-num {
  display: inline-block;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--color-accent);
  margin-bottom: 16px;
  letter-spacing: 0.05em;
}

.pillar-title {
  font-size: 1.125rem;
  font-weight: 700;
  color: var(--color-text);
  margin-bottom: 8px;
}

.pillar-desc {
  font-size: 0.9375rem;
  color: var(--color-text-muted);
  line-height: 1.65;
}

@media (max-width: 880px) {
  .pillar-grid { grid-template-columns: 1fr; }
}
</style>
