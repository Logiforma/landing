<script setup lang="ts">
import { RouterLink } from 'vue-router'
import type { ProductDetail } from '@/data/products/types'
import ProductIcon from '@/components/ProductIcon.vue'

defineProps<{ products: ProductDetail[] }>()
</script>

<template>
  <section class="products section">
    <div class="container">
      <header class="section-header fade-in">
        <span class="section-label">Our Products</span>
        <h2 class="section-title">Five products. One platform.</h2>
        <p class="section-subtitle">
          Each product is purpose-built for a domain — and built on the same modern, secure and scalable
          Logiforma platform.
        </p>
      </header>

      <div class="product-grid">
        <RouterLink
          v-for="(p, i) in products"
          :key="p.id"
          :to="p.slug"
          class="product-card fade-in"
          :style="{ '--p-accent': p.accent, '--p-soft': p.accentSoft, transitionDelay: `${i * 0.06}s` }"
        >
          <div class="card-header">
            <span class="card-glyph"><ProductIcon :id="p.id" /></span>
            <span class="product-eyebrow">{{ p.eyebrow }}</span>
          </div>
          <h3 class="product-name">{{ p.name }}</h3>
          <p class="product-tagline">{{ p.tagline }}</p>
          <p class="product-desc">{{ p.shortDesc }}</p>
          <ul class="product-points">
            <li v-for="pt in p.highlights" :key="pt">
              <span class="dot" aria-hidden="true"></span>{{ pt }}
            </li>
          </ul>
          <span class="product-link">
            Learn more <span aria-hidden="true">→</span>
          </span>
        </RouterLink>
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

.product-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

.product-card {
  display: flex;
  flex-direction: column;
  padding: 36px 32px;
  background: var(--color-white);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  transition: border-color var(--transition), transform var(--transition), box-shadow var(--transition);
  position: relative;
  overflow: hidden;
}

.product-card::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  height: 3px;
  width: 100%;
  background: linear-gradient(90deg, var(--p-accent, var(--color-accent)), transparent);
  transform: translateX(-100%);
  transition: transform 0.4s ease;
}

.product-card:hover {
  border-color: color-mix(in srgb, var(--p-accent, var(--color-accent)) 40%, var(--color-border));
  transform: translateY(-3px);
  box-shadow: var(--shadow-lg);
}

.product-card:hover::after {
  transform: translateX(0);
}

.card-header {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px 20px;
  margin: -36px -32px 24px;
  background: var(--p-soft, var(--color-bg-soft));
  border-bottom: 1px solid color-mix(in srgb, var(--p-accent, var(--color-accent)) 18%, transparent);
}

.card-glyph {
  width: 28px;
  height: 28px;
  border-radius: 8px;
  background: var(--p-accent, var(--color-accent));
  color: #fff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 6px;
  flex-shrink: 0;
}

.product-eyebrow {
  display: inline-block;
  font-size: 0.7rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: var(--p-accent, var(--color-accent));
  margin-bottom: 0;
}

.product-name {
  font-size: 1.5rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--color-text);
  margin-bottom: 6px;
}

.product-tagline {
  font-size: 0.95rem;
  font-weight: 500;
  color: var(--color-text-secondary);
  margin-bottom: 14px;
}

.product-desc {
  font-size: 0.9375rem;
  color: var(--color-text-muted);
  line-height: 1.65;
  margin-bottom: 20px;
}

.product-points {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px 16px;
  margin-bottom: 24px;
}

.product-points li {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.85rem;
  color: var(--color-text-secondary);
}

.dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--color-accent);
  flex-shrink: 0;
}

.product-link {
  margin-top: auto;
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--color-accent);
  display: inline-flex;
  align-items: center;
  gap: 4px;
  transition: gap var(--transition);
}

.product-card:hover .product-link { gap: 8px; }

@media (max-width: 880px) {
  .product-grid { grid-template-columns: 1fr; }
}

@media (max-width: 480px) {
  .product-points { grid-template-columns: 1fr; }
}
</style>
