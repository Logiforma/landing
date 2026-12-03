<script setup lang="ts">
import { EcoPageGrid } from 'vue-ecosphere'
import SectionHeader from '@/components/shared/SectionHeader.vue'
import FeatureCard from '@/components/shared/FeatureCard.vue'

const values = [
  {
    title: 'Innovation',
    desc: 'Leveraging AI and modern engineering to drive real transformation.',
  },
  {
    title: 'Customer-centricity',
    desc: 'Designing solutions around real workflows, not generic templates.',
  },
  {
    title: 'Integrity & security',
    desc: 'GDPR and DPDP-aligned practices baked into every product.',
  },
  {
    title: 'Scalability',
    desc: 'Systems that grow with your business — through 20x demand spikes and beyond.',
  },
  {
    title: 'Efficiency',
    desc: 'Measurable cost savings and productivity improvements you can defend.',
  },
]
</script>

<template>
  <section class="section section--band">
    <div class="container">
      <SectionHeader eyebrow="Core Values" title="What drives us." class="fade-in" />

      <EcoPageGrid layout="3">
        <FeatureCard
          v-for="(v, i) in values"
          :key="v.title"
          :num="String(i + 1).padStart(2, '0')"
          :title="v.title"
          class="fade-in"
          :style="{ transitionDelay: `${i * 0.06}s` }"
        >
          {{ v.desc }}
        </FeatureCard>
      </EcoPageGrid>
    </div>
  </section>
</template>
