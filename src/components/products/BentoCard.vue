<script setup lang="ts">
import { RouterLink } from 'vue-router'
import type { ProductDetail } from '@/data/products/types'

defineProps<{ product: ProductDetail; wide?: boolean }>()
</script>

<template>
  <RouterLink
    :to="product.slug"
    class="bento-card fade-in"
    :class="{ wide }"
    :style="{ '--accent': product.accent, '--accent-soft': product.accentSoft }"
  >
    <div class="bento-art" aria-hidden="true">
      <slot />
    </div>
    <div class="bento-body">
      <span class="bento-eyebrow">{{ product.eyebrow }}</span>
      <h3 class="bento-name">{{ product.name }}</h3>
      <p class="bento-tag">{{ product.tagline }}</p>
      <ul class="bento-points">
        <li v-for="h in product.highlights.slice(0, 3)" :key="h">
          <span class="tick" aria-hidden="true"></span>{{ h }}
        </li>
      </ul>
      <span class="bento-link">Explore {{ product.name }}<span aria-hidden="true">→</span></span>
    </div>
  </RouterLink>
</template>

<style scoped>
.bento-card {
  position: relative;
  display: flex;
  flex-direction: column;
  border-radius: 28px;
  overflow: hidden;
  min-height: 460px;
  background: linear-gradient(180deg, var(--accent-soft) 0%, #ffffff 100%);
  border: 1px solid var(--color-border);
  box-shadow: 0 20px 50px rgba(15, 23, 42, 0.06), 0 4px 12px rgba(15, 23, 42, 0.04);
  color: var(--accent);
  transition: transform var(--transition), box-shadow var(--transition), border-color var(--transition);
}
.bento-card:hover {
  transform: translateY(-4px);
  border-color: var(--accent);
  box-shadow: 0 28px 64px rgba(15, 23, 42, 0.10), 0 8px 24px rgba(15, 23, 42, 0.06);
}

/* Wide (Forge): a horizontal feature card on desktop. */
.bento-card.wide { flex-direction: row; align-items: stretch; min-height: 0; }
.bento-card.wide .bento-art { width: 42%; height: auto; }
.bento-card.wide .bento-body { flex: 1; justify-content: center; }

.bento-art {
  position: relative;
  height: 240px;
  background: linear-gradient(135deg, var(--accent) 0%, color-mix(in srgb, var(--accent) 70%, #ffffff) 100%);
  background-color: var(--accent);
  overflow: hidden;
}
.bento-art::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(255, 255, 255, 0.18) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.18) 1px, transparent 1px);
  background-size: 40px 40px;
  -webkit-mask-image: radial-gradient(ellipse 70% 70% at 50% 50%, #000 30%, transparent 80%);
  mask-image: radial-gradient(ellipse 70% 70% at 50% 50%, #000 30%, transparent 80%);
  opacity: 0.7;
}
.bento-art :deep(svg) {
  position: relative;
  width: 100%;
  height: 100%;
  display: block;
  color: var(--accent);
}

.bento-body {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 28px 32px 32px;
  background: #ffffff;
  color: var(--color-text);
}

.bento-eyebrow {
  font-size: 0.7rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.14em;
  color: var(--accent);
  margin-bottom: 10px;
}
.bento-name {
  font-size: 1.875rem;
  font-weight: 800;
  letter-spacing: -0.025em;
  color: var(--color-text);
  margin-bottom: 6px;
}
.bento-tag {
  font-size: 0.9375rem;
  color: var(--color-text-muted);
  line-height: 1.55;
  margin-bottom: 18px;
}
.bento-points {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 22px;
}
.bento-points li {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 0.875rem;
  color: var(--color-text-secondary);
}
.tick {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: var(--accent-soft);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.tick::after {
  content: '';
  display: block;
  width: 4px;
  height: 7px;
  border: 2px solid var(--accent);
  border-top: 0;
  border-left: 0;
  transform: rotate(45deg) translate(0, -1px);
}
.bento-link {
  margin-top: auto;
  font-size: 0.9375rem;
  font-weight: 600;
  color: var(--accent);
  display: inline-flex;
  align-items: center;
  gap: 6px;
  transition: gap var(--transition);
}
.bento-card:hover .bento-link { gap: 12px; }

@media (max-width: 980px) {
  .bento-card.wide { flex-direction: column; }
  .bento-card.wide .bento-art { width: 100%; height: 240px; }
}

@media (max-width: 560px) {
  .bento-card { min-height: 0; }
  .bento-art { height: 180px; }
  .bento-body { padding: 22px 24px 26px; }
  .bento-name { font-size: 1.625rem; }
}
</style>
