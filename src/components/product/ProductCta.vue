<script setup lang="ts">
import { RouterLink } from 'vue-router'

defineProps<{ name: string }>()
</script>

<template>
  <section class="section cta">
    <div class="container">
      <div class="cta-card fade-in">
        <h2 class="cta-title">Ready to see {{ name }} in action?</h2>
        <p class="cta-desc">Get a personalized walkthrough tailored to your operations.</p>
        <div class="cta-buttons">
          <RouterLink to="/contact" class="btn btn-accent">Get a demo</RouterLink>
          <RouterLink to="/pricing" class="btn btn-outline">See pricing</RouterLink>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.cta-card {
  text-align: center;
  padding: 56px 32px;
  background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
  border-radius: var(--radius);
  position: relative;
  overflow: hidden;
}

.cta-card::before {
  content: '';
  position: absolute;
  top: -200px;
  left: 50%;
  transform: translateX(-50%);
  width: 700px;
  height: 500px;
  background: radial-gradient(ellipse, var(--color-accent-glow), transparent 70%);
  pointer-events: none;
}

.cta-title {
  font-size: clamp(1.5rem, 2.8vw, 2rem);
  font-weight: 800;
  letter-spacing: -0.025em;
  color: var(--color-white);
  margin-bottom: 12px;
  position: relative;
}

.cta-desc {
  font-size: 1rem;
  color: rgba(255, 255, 255, 0.75);
  margin-bottom: 24px;
  position: relative;
}

.cta-buttons {
  display: flex;
  gap: 12px;
  justify-content: center;
  flex-wrap: wrap;
  position: relative;
}

.cta-card :deep(.btn-outline) {
  background: transparent;
  border-color: rgba(255, 255, 255, 0.2);
  color: var(--color-white);
}

.cta-card :deep(.btn-outline:hover) {
  background: rgba(255, 255, 255, 0.08);
  border-color: rgba(255, 255, 255, 0.4);
}
</style>
