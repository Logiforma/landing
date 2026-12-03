<script setup lang="ts">
import { products } from '@/data/products'
import { useScrollReveal } from '@/composables/useScrollReveal'
import PricingHero from '@/components/pricing/PricingHero.vue'
import ProductPricingGrid from '@/components/pricing/ProductPricingGrid.vue'
import AiCallout from '@/components/pricing/AiCallout.vue'
import FaqSection from '@/components/pricing/FaqSection.vue'
import CtaRow from '@/components/shared/CtaRow.vue'
import RouteButton from '@/components/shared/RouteButton.vue'

useScrollReveal()
</script>

<template>
  <div class="pricing-page">
    <PricingHero />
    <ProductPricingGrid :products="products" />
    <AiCallout />
    <FaqSection />

    <section class="section">
      <div class="container">
        <CtaRow title="Need a tailored quote?" class="fade-in">
          Multi-product bundles, multi-campus universities and large enterprises &mdash; we&rsquo;ll
          scope it for you.
          <template #action>
            <RouteButton to="/contact" variant="primary">Request a proposal</RouteButton>
          </template>
        </CtaRow>
      </div>
    </section>
  </div>
</template>
