<script setup lang="ts">
import { useScrollReveal } from '@/composables/useScrollReveal'
import AboutHero from '@/components/about/AboutHero.vue'
import OurStory from '@/components/about/OurStory.vue'
import CoreValues from '@/components/about/CoreValues.vue'
import OurApproach from '@/components/about/OurApproach.vue'
import LookingAhead from '@/components/about/LookingAhead.vue'
import CtaRow from '@/components/shared/CtaRow.vue'
import RouteButton from '@/components/shared/RouteButton.vue'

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
        <CtaRow title="Want to see what we’re building?" class="fade-in">
          Take a tour of the products that run on Logiforma.
          <template #action>
            <RouteButton to="/products" variant="primary">Explore products</RouteButton>
          </template>
        </CtaRow>
      </div>
    </section>
  </div>
</template>
