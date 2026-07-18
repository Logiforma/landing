<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<template>
  <section class="cta section">
    <div class="container">
      <div class="cta-card fade-in">
        <h2 class="cta-title">Ready to modernize your enterprise applications?</h2>
        <p class="cta-desc">
          Get a personalized walkthrough of the products that fit your business.
        </p>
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
  padding: 72px 40px;
  background: linear-gradient(135deg, #fff5f4 0%, #fef0f0 30%, #ffffff 60%, #f0f4ff 100%);
  border: 1.5px solid rgba(214, 66, 56, 0.18);
  border-radius: var(--radius);
  position: relative;
  overflow: hidden;
}

.cta-card::before {
  content: '';
  position: absolute;
  top: -150px;
  left: 50%;
  transform: translateX(-50%);
  width: 600px;
  height: 400px;
  background: radial-gradient(ellipse, rgba(214, 66, 56, 0.10), transparent 70%);
  pointer-events: none;
}

.cta-title {
  font-size: clamp(1.6rem, 3vw, 2.25rem);
  font-weight: 800;
  letter-spacing: -0.025em;
  color: var(--color-text);
  margin-bottom: 14px;
  position: relative;
}

.cta-desc {
  font-size: 1.0625rem;
  color: var(--color-text-muted);
  margin-bottom: 28px;
  position: relative;
}

.cta-buttons {
  display: flex;
  gap: 12px;
  justify-content: center;
  flex-wrap: wrap;
  position: relative;
}
</style>
