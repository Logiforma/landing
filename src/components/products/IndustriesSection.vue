<script setup lang="ts">
const industries = [
  { name: 'Education', desc: 'Schools, colleges and universities running every operation on Campus.' },
  { name: 'Fashion & Retail', desc: 'Multi-channel inventory, seasonal spikes and marketplace ops with ChannelPilot.' },
  { name: 'HVAC & Distribution', desc: 'Service scheduling, parts, field operations and dealer networks.' },
  { name: 'Modern Workplaces', desc: 'Growing teams running people operations on Workforce.' },
]
</script>

<template>
  <section class="section industries">
    <div class="container">
      <header class="section-header fade-in">
        <span class="section-label">Industries</span>
        <h2 class="section-title">Built for complex operations.</h2>
        <p class="section-subtitle">
          Especially powerful for organizations dealing with complex supply chains,
          high transaction volumes and multi-system integrations.
        </p>
      </header>
      <div class="industries-grid">
        <div
          v-for="(industry, i) in industries"
          :key="industry.name"
          class="industry-card fade-in"
          :style="{ transitionDelay: `${i * 0.06}s` }"
        >
          <h3>{{ industry.name }}</h3>
          <p>{{ industry.desc }}</p>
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
.section-header .section-subtitle { margin: 0 auto; }

.industries-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}
.industry-card {
  padding: 28px 24px;
  background: #fff;
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  transition: all var(--transition);
}
.industry-card:hover {
  border-color: var(--color-border-strong);
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
}
.industry-card h3 {
  font-size: 1.0625rem;
  font-weight: 700;
  color: var(--color-text);
  margin-bottom: 6px;
}
.industry-card p {
  font-size: 0.875rem;
  color: var(--color-text-muted);
  line-height: 1.6;
}

@media (max-width: 980px) {
  .industries-grid { grid-template-columns: 1fr 1fr; }
}

@media (max-width: 560px) {
  .industries-grid { grid-template-columns: 1fr; }
}
</style>
