<script setup lang="ts">
import SectionHeader from '@/components/shared/SectionHeader.vue'
import FeatureCard from '@/components/shared/FeatureCard.vue'

const goals = [
  'Expanding AI-driven analytics and predictive intelligence.',
  'Strengthening integrations across emerging technologies.',
  'Scaling our presence across new industries and markets.',
]
</script>

<template>
  <section class="section section--band">
    <div class="container">
      <SectionHeader eyebrow="Looking Ahead" title="Strategic direction." class="fade-in">
        We continuously enhance our platform to stay ahead of the evolving enterprise landscape.
      </SectionHeader>

      <div class="lf-cols lf-cols--3">
        <FeatureCard
          v-for="(goal, i) in goals"
          :key="i"
          icon="arrow-right-line"
          class="fade-in"
          :style="{ transitionDelay: `${i * 0.08}s` }"
        >
          {{ goal }}
        </FeatureCard>
      </div>
    </div>
  </section>
</template>
