<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<template>
  <section class="hero-light">
    <div class="hero-bg" aria-hidden="true"></div>
    <div class="container hero-inner">
      <span class="hero-pill fade-in">
        <span class="hero-pill-dot"></span>
        The Logiforma product suite
      </span>
      <h1 class="hero-title fade-in">
        Five products.<br />
        <span class="hero-grad">One unified platform.</span>
      </h1>
      <p class="hero-desc fade-in">
        Purpose-built apps for the operations that run modern businesses — schools, supply chains,
        people ops and data — connected by a single, intelligent foundation.
      </p>
      <div class="hero-cta fade-in">
        <RouterLink to="/contact" class="btn btn-accent">Get a demo <span aria-hidden="true">→</span></RouterLink>
        <RouterLink to="/pricing" class="btn btn-outline">See pricing</RouterLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero-light {
  position: relative;
  padding: calc(var(--nav-height) + 96px) 0 100px;
  background: #ffffff;
  overflow: hidden;
  isolation: isolate;
}

/* Subtle dot grid */
.hero-light::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image: radial-gradient(circle, rgba(15, 23, 42, 0.08) 1px, transparent 1.2px);
  background-size: 28px 28px;
  -webkit-mask-image: radial-gradient(ellipse 80% 70% at 50% 50%, #000 20%, transparent 72%);
  mask-image: radial-gradient(ellipse 80% 70% at 50% 50%, #000 20%, transparent 72%);
  pointer-events: none;
}

/* Product-colour ambient blobs */
.hero-bg {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background:
    radial-gradient(360px 280px at 90% 10%, rgba( 37,  99, 235, 0.09), transparent 70%),
    radial-gradient(340px 260px at  8% 16%, rgba(245, 158,  11, 0.09), transparent 70%),
    radial-gradient(400px 300px at  5% 82%, rgba( 16, 185, 129, 0.08), transparent 70%),
    radial-gradient(360px 280px at 88% 82%, rgba(124,  58, 237, 0.09), transparent 70%),
    radial-gradient(560px 380px at 50% -5%, rgba(214,  66,  56, 0.11), transparent 65%);
}

.hero-inner {
  position: relative;
  z-index: 1;
  text-align: center;
  max-width: 880px;
}

.hero-pill {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 7px 16px;
  background: var(--color-bg-soft);
  border: 1px solid var(--color-border);
  border-radius: 999px;
  font-size: 0.8125rem;
  font-weight: 600;
  color: var(--color-text-secondary);
  margin-bottom: 28px;
}

.hero-pill-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #4ade80;
  box-shadow: 0 0 0 3px rgba(74, 222, 128, 0.22);
}

.hero-title {
  font-size: clamp(2.75rem, 7vw, 5rem);
  font-weight: 800;
  letter-spacing: -0.04em;
  line-height: 1.02;
  margin: 0 0 22px;
  color: var(--color-text);
}

.hero-grad {
  background: linear-gradient(120deg, #d64238 10%, #f59e0b 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  color: transparent;
}

.hero-desc {
  font-size: 1.125rem;
  color: var(--color-text-muted);
  max-width: 680px;
  margin: 0 auto 40px;
  line-height: 1.65;
}

.hero-cta {
  display: inline-flex;
  gap: 12px;
  flex-wrap: wrap;
  justify-content: center;
}

@media (prefers-reduced-motion: reduce) {
  .hero-light { animation: none; }
}
</style>
