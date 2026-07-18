<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { products } from '@/data/products'
import { useScrollReveal } from '@/composables/useScrollReveal'
import PricingHero from '@/components/pricing/PricingHero.vue'
import ProductPricingGrid from '@/components/pricing/ProductPricingGrid.vue'
import AiCallout from '@/components/pricing/AiCallout.vue'
import FaqSection from '@/components/pricing/FaqSection.vue'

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
        <div class="inline-cta fade-in">
          <div>
            <h3>Need a tailored quote?</h3>
            <p>Multi-product bundles, multi-campus universities and large enterprises &mdash; we&rsquo;ll scope it for you.</p>
          </div>
          <RouterLink to="/contact" class="btn btn-accent">Request a proposal</RouterLink>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.inline-cta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 36px 40px;
  background: var(--color-white);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  gap: 24px;
  box-shadow: var(--shadow-sm);
}
.inline-cta h3 {
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--color-text);
  margin-bottom: 6px;
}
.inline-cta p {
  font-size: 0.9375rem;
  color: var(--color-text-muted);
}

@media (max-width: 880px) {
  .inline-cta { flex-direction: column; text-align: center; padding: 28px 24px; }
}
</style>
