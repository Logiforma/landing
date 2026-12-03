<script setup lang="ts">
import { EcoIcon } from 'vue-ecosphere'
import type { ProductDetail } from '@/data/products/types'
import SectionHeader from '@/components/shared/SectionHeader.vue'
import LinkCard from '@/components/shared/LinkCard.vue'

defineProps<{ products: ProductDetail[] }>()
</script>

<template>
  <section class="section">
    <div class="container">
      <SectionHeader
        eyebrow="Also on Logiforma"
        title="Explore the rest of the platform."
        class="fade-in"
      />

      <div class="lf-cols lf-cols--3">
        <LinkCard
          v-for="(p, i) in products"
          :key="p.id"
          :to="p.slug"
          class="fade-in"
          :style="{ transitionDelay: `${i * 0.05}s` }"
        >
          <p class="eyebrow">{{ p.eyebrow }}</p>
          <h3 class="display-3 lf-other__name">{{ p.name }}</h3>
          <p class="body-sm lf-other__tagline">{{ p.tagline }}</p>
          <span class="link lf-other__more">
            Learn more <EcoIcon name="arrow-right-line" class="arr" />
          </span>
        </LinkCard>
      </div>
    </div>
  </section>
</template>

<style scoped>
.lf-other__name {
  margin-top: var(--sp-12);
}

.lf-other__tagline {
  flex: 1;
  margin: var(--sp-6) 0 var(--sp-16);
}

.lf-other__more {
  align-self: flex-start;
}
</style>
