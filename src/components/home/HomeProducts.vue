<script setup lang="ts">
import { EcoIcon } from 'vue-ecosphere'
import type { ProductDetail } from '@/data/products/types'
import SectionHeader from '@/components/shared/SectionHeader.vue'
import LinkCard from '@/components/shared/LinkCard.vue'
import ProductGlyph from '@/components/shared/ProductGlyph.vue'

defineProps<{ products: ProductDetail[] }>()
</script>

<template>
  <section class="section">
    <div class="container">
      <SectionHeader eyebrow="Our Products" title="Five products. One platform." class="fade-in">
        Each product is purpose-built for a domain — and built on the same modern, secure and
        scalable Logiforma platform.
      </SectionHeader>

      <div class="lf-cols lf-cols--2">
        <LinkCard
          v-for="(p, i) in products"
          :key="p.id"
          :to="p.slug"
          class="fade-in"
          :style="{ transitionDelay: `${i * 0.06}s` }"
        >
          <div class="lf-product__head">
            <ProductGlyph :id="p.id" />
            <p class="eyebrow">{{ p.eyebrow }}</p>
          </div>
          <h3 class="display-3">{{ p.name }}</h3>
          <p class="body lf-product__tagline">{{ p.tagline }}</p>
          <p class="body-sm lf-product__desc">{{ p.shortDesc }}</p>
          <ul class="body-sm lf-product__points">
            <li v-for="pt in p.highlights" :key="pt">
              <EcoIcon name="check-line" class="lf-product__tick" />{{ pt }}
            </li>
          </ul>
          <span class="link lf-product__more">
            Learn more <EcoIcon name="arrow-right-line" class="arr" />
          </span>
        </LinkCard>
      </div>
    </div>
  </section>
</template>

<style scoped>
.lf-product__head {
  display: flex;
  align-items: center;
  gap: var(--sp-12);
  margin: var(--sp-4) 0 var(--sp-16);
}

.lf-product__tagline {
  margin-top: var(--sp-6);
  color: var(--text-secondary);
}

.lf-product__desc {
  margin-top: var(--sp-12);
}

.lf-product__points {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--sp-8) var(--sp-16);
  margin: var(--sp-16) 0 var(--sp-20);
}

.lf-product__points li {
  display: flex;
  align-items: center;
  gap: var(--sp-8);
}

.lf-product__tick {
  color: var(--accent);
}

.lf-product__more {
  align-self: flex-start;
  margin-top: auto;
}

@media (max-width: 480px) {
  .lf-product__points {
    grid-template-columns: 1fr;
  }
}
</style>
