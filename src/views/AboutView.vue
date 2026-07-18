<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { useScrollReveal } from '@/composables/useScrollReveal'
import AboutHero from '@/components/about/AboutHero.vue'
import OurStory from '@/components/about/OurStory.vue'
import CoreValues from '@/components/about/CoreValues.vue'
import OurApproach from '@/components/about/OurApproach.vue'
import LookingAhead from '@/components/about/LookingAhead.vue'

useScrollReveal()
</script>

<template>
  <div class="about-page">
    <AboutHero />
    <OurStory />
    <CoreValues />
    <OurApproach />
    <LookingAhead />

    <section class="section">
      <div class="container">
        <div class="inline-cta fade-in">
          <div>
            <h3>Want to see what we&rsquo;re building?</h3>
            <p>Take a tour of the products that run on Logiforma.</p>
          </div>
          <RouterLink to="/products" class="btn btn-accent">Explore products</RouterLink>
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
