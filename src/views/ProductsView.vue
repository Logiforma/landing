<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { useScrollReveal } from '@/composables/useScrollReveal'
import ProductsHero from '@/components/products/ProductsHero.vue'
import BentoGrid from '@/components/products/BentoGrid.vue'
import PlatformPillars from '@/components/products/PlatformPillars.vue'
import IndustriesSection from '@/components/products/IndustriesSection.vue'

useScrollReveal()
</script>

<template>
  <div class="products-page">
    <ProductsHero />
    <BentoGrid />
    <PlatformPillars />
    <IndustriesSection />

    <!-- Inline CTA -->
    <section class="section">
      <div class="container">
        <div class="inline-cta fade-in">
          <div>
            <h3>Need help choosing the right product?</h3>
            <p>We&rsquo;ll walk you through the platform and tailor it to your operations.</p>
          </div>
          <RouterLink to="/contact" class="btn btn-accent">Talk to us</RouterLink>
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
  gap: 24px;
  padding: 40px 44px;
  background: linear-gradient(135deg, #fdecea 0%, #ffffff 60%, #e6efff 100%);
  background-color: #fdecea;
  border: 1px solid rgba(214, 66, 56, 0.22);
  border-radius: var(--radius);
  box-shadow: var(--shadow-sm);
}
.inline-cta h3 {
  font-size: 1.375rem;
  font-weight: 800;
  letter-spacing: -0.01em;
  color: var(--color-text);
  margin-bottom: 6px;
}
.inline-cta p {
  font-size: 0.9375rem;
  color: var(--color-text-muted);
}

@media (max-width: 980px) {
  .inline-cta { flex-direction: column; text-align: center; padding: 32px 24px; }
}
</style>
