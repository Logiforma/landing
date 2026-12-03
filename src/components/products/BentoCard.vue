<script setup lang="ts">
import { EcoCard, EcoIcon } from 'vue-ecosphere'
import type { ProductDetail } from '@/data/products/types'

defineProps<{ product: ProductDetail; wide?: boolean }>()
</script>

<template>
  <EcoCard tag="RouterLink" :to="product.slug" flush class="lf-bento-card fade-in">
    <div class="lf-bento" :class="{ 'lf-bento--wide': wide }">
      <div class="lf-bento__art" aria-hidden="true">
        <slot />
      </div>
      <div class="lf-bento__body">
        <p class="eyebrow">{{ product.eyebrow }}</p>
        <h3 class="display-2 lf-bento__name">{{ product.name }}</h3>
        <p class="body-sm lf-bento__tagline">{{ product.tagline }}</p>
        <ul class="body-sm lf-bento__points">
          <li v-for="h in product.highlights.slice(0, 3)" :key="h">
            <EcoIcon name="check-line" class="lf-bento__tick" />{{ h }}
          </li>
        </ul>
        <span class="link lf-bento__more">
          Explore {{ product.name }} <EcoIcon name="arrow-right-line" class="arr" />
        </span>
      </div>
    </div>
  </EcoCard>
</template>

<style scoped>
.lf-bento-card {
  overflow: hidden;
}

.lf-bento-card:hover {
  border-color: var(--border-strong);
}

.lf-bento {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.lf-bento__art {
  height: 240px;
  background: var(--accent-tint);
  border-bottom: 1px solid var(--border);
  color: var(--accent);
}

.lf-bento__art :deep(svg) {
  width: 100%;
  height: 100%;
}

.lf-bento__body {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: var(--sp-24) var(--sp-32) var(--sp-32);
}

.lf-bento__name {
  margin-top: var(--sp-12);
}

.lf-bento__tagline {
  margin-top: var(--sp-6);
}

.lf-bento__points {
  display: flex;
  flex-direction: column;
  gap: var(--sp-8);
  margin: var(--sp-16) 0 var(--sp-24);
}

.lf-bento__points li {
  display: flex;
  align-items: center;
  gap: var(--sp-8);
}

.lf-bento__tick {
  color: var(--accent);
}

.lf-bento__more {
  align-self: flex-start;
  margin-top: auto;
}

/* Wide (Forge): a horizontal feature card on desktop. */
.lf-bento--wide {
  flex-direction: row;
}

.lf-bento--wide .lf-bento__art {
  width: 42%;
  height: auto;
  border-bottom: 0;
  border-right: 1px solid var(--border);
}

.lf-bento--wide .lf-bento__body {
  justify-content: center;
}

@media (max-width: 980px) {
  .lf-bento--wide {
    flex-direction: column;
  }

  .lf-bento--wide .lf-bento__art {
    width: 100%;
    height: 240px;
    border-right: 0;
    border-bottom: 1px solid var(--border);
  }
}

@media (max-width: 560px) {
  .lf-bento__art,
  .lf-bento--wide .lf-bento__art {
    height: 180px;
  }

  .lf-bento__body {
    padding: var(--sp-20) var(--sp-24) var(--sp-24);
  }
}
</style>
