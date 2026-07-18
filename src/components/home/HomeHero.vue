<script setup lang="ts">
import { RouterLink } from 'vue-router'
import type { ProductDetail } from '@/data/products/types'
import HeroChips from './HeroChips.vue'

defineProps<{ products: ProductDetail[] }>()
</script>

<template>
  <section class="hero">
    <div class="hero-bg" aria-hidden="true"></div>
    <div class="container hero-inner">
      <span class="hero-eyebrow">
        <span class="eyebrow-dot"></span>
        The platform for modern enterprises
      </span>
      <h1 class="hero-title">
        One platform.<br />
        <span class="accent">Every business application</span> you need.
      </h1>
      <p class="hero-desc">
        Logiforma builds and operates the digital backbone for enterprises — a unified suite of products
        that connect your teams, your data and your operations.
      </p>
      <div class="hero-buttons">
        <RouterLink to="/products" class="btn btn-accent">
          Explore products
          <span aria-hidden="true">→</span>
        </RouterLink>
        <RouterLink to="/contact" class="btn btn-outline">Talk to us</RouterLink>
      </div>
      <ul class="hero-meta">
        <li>GDPR &amp; DPDP compliant</li>
        <li aria-hidden="true">·</li>
        <li>Native ERP integrations</li>
        <li aria-hidden="true">·</li>
        <li>Available on Web, iOS &amp; Android</li>
      </ul>
      <HeroChips :products="products" />
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  padding: calc(var(--nav-height) + 100px) 0 80px;
  background: #ffffff;
  overflow: hidden;
  isolation: isolate;
}

/* Subtle dot grid */
.hero::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image: radial-gradient(circle, rgba(15, 23, 42, 0.08) 1px, transparent 1.2px);
  background-size: 24px 24px;
  -webkit-mask-image: radial-gradient(ellipse 85% 80% at 50% 50%, #000 20%, transparent 70%);
  mask-image: radial-gradient(ellipse 85% 80% at 50% 50%, #000 20%, transparent 70%);
  pointer-events: none;
}

/* Product-colour ambient blobs */
.hero-bg {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background:
    radial-gradient(380px 300px at 92%  8%,  rgba(245, 158,  11, 0.11), transparent 70%),
    radial-gradient(360px 280px at  6% 14%,  rgba(124,  58, 237, 0.09), transparent 70%),
    radial-gradient(420px 320px at  5% 88%,  rgba( 37,  99, 235, 0.10), transparent 70%),
    radial-gradient(380px 300px at 90% 88%,  rgba( 16, 185, 129, 0.10), transparent 70%),
    radial-gradient(600px 400px at 50% -5%,  rgba(214,  66,  56, 0.12), transparent 65%);
}

.hero-inner {
  position: relative;
  z-index: 1;
  text-align: center;
  max-width: 900px;
}

.hero-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 7px 16px;
  font-size: 0.8125rem;
  font-weight: 600;
  letter-spacing: 0.015em;
  color: var(--color-text-secondary);
  background: var(--color-bg-soft);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-pill);
  margin-bottom: 28px;
}

.eyebrow-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #4ade80;
  box-shadow: 0 0 0 3px rgba(74, 222, 128, 0.22);
  flex-shrink: 0;
}

.hero-title {
  font-size: clamp(2.6rem, 6.5vw, 5rem);
  font-weight: 800;
  line-height: 1.02;
  letter-spacing: -0.04em;
  color: var(--color-text);
  margin-bottom: 22px;
}

.accent {
  background: linear-gradient(120deg, #d64238 10%, #f59e0b 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  color: transparent;
}

.hero-desc {
  font-size: clamp(1rem, 1.4vw, 1.175rem);
  color: var(--color-text-muted);
  max-width: 640px;
  margin: 0 auto 36px;
  line-height: 1.65;
}

.hero-buttons {
  display: flex;
  gap: 12px;
  justify-content: center;
  flex-wrap: wrap;
  margin-bottom: 24px;
}

.hero-meta {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
  gap: 14px;
  font-size: 0.8125rem;
  color: var(--color-text-muted);
  margin-bottom: 44px;
}
</style>
