<script setup lang="ts">
import { useScrollReveal } from '@/composables/useScrollReveal'
import ProductsHero from '@/components/products/ProductsHero.vue'
import BentoGrid from '@/components/products/BentoGrid.vue'
import PlatformPillars from '@/components/products/PlatformPillars.vue'
import IndustriesSection from '@/components/products/IndustriesSection.vue'
import CtaRow from '@/components/shared/CtaRow.vue'
import RouteButton from '@/components/shared/RouteButton.vue'

useScrollReveal()
</script>

<template>
  <div class="products-page">
    <ProductsHero />
    <BentoGrid />
    <PlatformPillars />
    <IndustriesSection />

    <section class="section">
      <div class="container">
        <CtaRow title="Need help choosing the right product?" class="fade-in">
          We&rsquo;ll walk you through the platform and tailor it to your operations.
          <template #action>
            <RouteButton to="/contact" variant="primary">Talk to us</RouteButton>
          </template>
        </CtaRow>
      </div>
    </section>
  </div>
</template>
