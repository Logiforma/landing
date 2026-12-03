<script setup lang="ts">
import type { ProductDetail } from '@/data/products/types'
import PageHero from '@/components/shared/PageHero.vue'
import RouteButton from '@/components/shared/RouteButton.vue'
import HeroChips from './HeroChips.vue'

defineProps<{ products: ProductDetail[] }>()
</script>

<template>
  <PageHero eyebrow="The platform for modern enterprises" centered>
    <template #title>
      One platform.<br />
      <em>Every business application</em> you need.
    </template>
    <p class="subhead fade-in">
      Logiforma builds and operates the digital backbone for enterprises — a unified suite of
      products that connect your teams, your data and your operations.
    </p>
    <div class="lf-home-hero__actions fade-in">
      <RouteButton to="/products" variant="primary" icon-end="arrow-right-line"
        >Explore products</RouteButton
      >
      <RouteButton to="/contact" variant="secondary">Talk to us</RouteButton>
    </div>
    <ul class="caption lf-home-hero__meta fade-in">
      <li>GDPR &amp; DPDP compliant</li>
      <li aria-hidden="true">·</li>
      <li>Native ERP integrations</li>
      <li aria-hidden="true">·</li>
      <li>Available on Web, iOS &amp; Android</li>
    </ul>
    <HeroChips :products="products" class="fade-in" />
  </PageHero>
</template>

<style scoped>
.lf-home-hero__actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--gap-inline);
  margin-top: var(--sp-32);
}

.lf-home-hero__meta {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--sp-12);
  margin: var(--sp-24) 0 var(--sp-40);
}
</style>
