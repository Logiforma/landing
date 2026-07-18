<script setup lang="ts">
const pillars = [
  { title: 'Connected by design', desc: 'Every product speaks the same data language — no glue code, no brittle sync.' },
  { title: 'AI where it matters', desc: 'Each product ships with an AI Pro tier purpose-built for its workflow.' },
  { title: 'Modern, secure infra', desc: 'GDPR & DPDP-aligned, encrypted at rest and in transit, SLA-backed uptime.' },
]
</script>

<template>
  <section class="section pillars">
    <div class="container">
      <header class="section-header fade-in">
        <span class="section-label">The Platform</span>
        <h2 class="section-title">One foundation. Compounding value.</h2>
        <p class="section-subtitle">
          Every Logiforma product is built on the same modern stack — so adopting one makes the next
          faster, cheaper and smarter.
        </p>
      </header>
      <div class="pillar-grid">
        <article
          v-for="(p, i) in pillars"
          :key="p.title"
          class="pillar-card fade-in"
          :style="{ transitionDelay: `${i * 0.06}s` }"
        >
          <span class="pillar-num">0{{ i + 1 }}</span>
          <h3>{{ p.title }}</h3>
          <p>{{ p.desc }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.pillars {
  background: linear-gradient(180deg, #ffffff 0%, var(--color-bg-soft) 100%);
  border-top: 1px solid var(--color-border);
  border-bottom: 1px solid var(--color-border);
}
.section-header {
  text-align: center;
  max-width: 720px;
  margin: 0 auto 48px;
}
.section-header .section-subtitle { margin: 0 auto; }

.pillar-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}
.pillar-card {
  background: #fff;
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  padding: 32px 28px;
  position: relative;
  overflow: hidden;
  transition: all var(--transition);
}
.pillar-card:hover {
  transform: translateY(-3px);
  border-color: var(--color-border-strong);
  box-shadow: var(--shadow-md);
}
.pillar-num {
  display: inline-block;
  font-size: 0.8125rem;
  font-weight: 800;
  letter-spacing: 0.1em;
  color: var(--color-accent);
  margin-bottom: 14px;
}
.pillar-card h3 {
  font-size: 1.25rem;
  font-weight: 700;
  margin-bottom: 8px;
  color: var(--color-text);
}
.pillar-card p {
  font-size: 0.9375rem;
  color: var(--color-text-muted);
  line-height: 1.65;
}

@media (max-width: 980px) {
  .pillar-grid { grid-template-columns: 1fr; }
}
</style>
