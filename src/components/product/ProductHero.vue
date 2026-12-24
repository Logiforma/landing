<script setup lang="ts">
import { EcoButton, EcoTags, EcoLink } from 'vue-ecosphere'
import type { ProductDetail } from '@/data/products/types'
import PageHero from '@/components/shared/PageHero.vue'
import { signupUrl } from '@/data/links'

defineProps<{ product: ProductDetail }>()
</script>

<template>
  <PageHero :eyebrow="product.eyebrow" :title="product.name">
    <template #top>
      <nav class="caption lf-crumbs fade-in" aria-label="Breadcrumb">
        <EcoLink to="/products">Products</EcoLink>
        <span aria-hidden="true">/</span>
        <span>{{ product.name }}</span>
      </nav>
    </template>

    <p v-if="product.formerly" class="caption lf-product-hero__formerly fade-in">
      {{ product.formerly }}
    </p>
    <p class="subhead fade-in">{{ product.tagline }}</p>
    <p class="body-sm lf-product-hero__desc fade-in">{{ product.longDesc }}</p>
    <div class="lf-product-hero__actions fade-in">
      <EcoButton v-if="product.signup" :href="signupUrl(product.signup)" variant="primary">
        Start a project
      </EcoButton>
      <EcoButton to="/contact" :variant="product.signup ? 'secondary' : 'primary'">
        Get a demo
      </EcoButton>
      <EcoButton v-if="product.pricing" variant="secondary" href="#pricing">See pricing</EcoButton>
      <EcoButton v-else to="/pricing" variant="secondary">See pricing</EcoButton>
    </div>
    <EcoTags :items="product.highlights" class="fade-in" />
  </PageHero>
</template>

<style scoped>
.lf-crumbs {
  display: flex;
  align-items: center;
  gap: var(--sp-8);
  margin-bottom: var(--sp-24);
}

.lf-product-hero__formerly {
  margin-top: var(--sp-6);
}

.lf-product-hero__desc {
  margin-top: var(--sp-16);
}

.lf-product-hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--gap-inline);
  margin: var(--sp-32) 0 var(--sp-24);
}
</style>
