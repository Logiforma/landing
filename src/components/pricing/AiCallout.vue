<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<template>
  <section class="section ai-callout-section">
    <div class="container">
      <div class="ai-callout fade-in">
        <div>
          <span class="section-label">AI Pro</span>
          <h2>AI, where it actually moves the needle.</h2>
          <p>
            Every product ships with an optional AI Pro tier. Campus uses AI for report cards,
            LMS tutoring and early-warning alerts on at-risk students. ChannelPilot turns demand
            sensing, allocation and scenario planning into a co-pilot for your channel team.
            Workforce automates screening, performance insights and attrition prediction. Core
            Data Platform adds anomaly detection, lineage inference and natural-language
            reporting on top of your master data.
          </p>
        </div>
        <div class="ai-cta">
          <RouterLink to="/contact" class="btn btn-accent">Talk to us about AI Pro</RouterLink>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.ai-callout-section { background: var(--color-bg-soft); }
.ai-callout {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 32px;
  align-items: center;
  padding: 40px;
  background: var(--color-white);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  box-shadow: var(--shadow-sm);
}
.ai-callout h2 {
  font-size: clamp(1.5rem, 2.4vw, 2rem);
  font-weight: 800;
  letter-spacing: -0.02em;
  color: var(--color-text);
  margin: 12px 0 14px;
}
.ai-callout p {
  font-size: 0.9375rem;
  color: var(--color-text-muted);
  line-height: 1.7;
}
.ai-cta { display: flex; justify-content: flex-end; }

@media (max-width: 880px) {
  .ai-callout { grid-template-columns: 1fr; padding: 28px; }
  .ai-cta { justify-content: flex-start; }
}
</style>
