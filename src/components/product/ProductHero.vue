<script setup lang="ts">
import { RouterLink } from 'vue-router'
import type { ProductDetail } from '@/data/products/types'

defineProps<{ product: ProductDetail }>()
</script>

<template>
  <section class="page-hero">
    <div class="container">
      <nav class="breadcrumb fade-in" aria-label="Breadcrumb">
        <RouterLink to="/products">Products</RouterLink>
        <span aria-hidden="true">/</span>
        <span>{{ product.name }}</span>
      </nav>

      <span class="section-label fade-in">{{ product.eyebrow }}</span>
      <h1 class="page-hero-title fade-in">{{ product.name }}</h1>
      <p v-if="product.formerly" class="formerly fade-in">{{ product.formerly }}</p>
      <p class="hero-tagline fade-in">{{ product.tagline }}</p>
      <p class="hero-desc fade-in">{{ product.longDesc }}</p>

      <div class="hero-cta fade-in">
        <RouterLink to="/contact" class="btn btn-accent">Get a demo</RouterLink>
        <a v-if="product.pricing" href="#pricing" class="btn btn-outline">See pricing</a>
        <RouterLink v-else to="/pricing" class="btn btn-outline">See pricing</RouterLink>
      </div>

      <ul class="highlights fade-in">
        <li v-for="h in product.highlights" :key="h">
          <span class="dot" aria-hidden="true"></span>{{ h }}
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.page-hero {
  padding: calc(var(--nav-height) + 64px) 0 56px;
  border-bottom: 1px solid var(--color-border);
  background: linear-gradient(180deg, var(--color-bg-soft) 0%, var(--color-white) 100%);
}

.breadcrumb {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.8125rem;
  color: var(--color-text-muted);
  margin-bottom: 24px;
}
.breadcrumb a {
  color: var(--color-text-muted);
  transition: color var(--transition);
}
.breadcrumb a:hover { color: var(--color-text); }
.breadcrumb span[aria-hidden] { color: var(--color-text-dim); }

.page-hero-title {
  font-size: clamp(2.5rem, 6vw, 4.25rem);
  font-weight: 800;
  line-height: 1.05;
  letter-spacing: -0.035em;
  color: var(--color-text);
  margin-bottom: 6px;
}

.formerly {
  font-size: 0.9375rem;
  color: var(--color-text-dim);
  font-style: italic;
  margin-bottom: 16px;
}

.hero-tagline {
  font-size: clamp(1.125rem, 1.6vw, 1.375rem);
  font-weight: 500;
  color: var(--color-text-secondary);
  margin-bottom: 18px;
  max-width: 720px;
  line-height: 1.4;
}

.hero-desc {
  font-size: 1.0625rem;
  color: var(--color-text-muted);
  line-height: 1.7;
  max-width: 720px;
  margin-bottom: 32px;
}

.hero-cta {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 32px;
}

.highlights {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 18px;
  font-size: 0.875rem;
  color: var(--color-text-secondary);
}

.highlights li {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--color-accent);
  flex-shrink: 0;
}

@media (max-width: 560px) {
  .page-hero { padding-top: calc(var(--nav-height) + 40px); }
}
</style>
