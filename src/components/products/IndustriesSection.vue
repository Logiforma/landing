<script setup lang="ts">
import SectionHeader from '@/components/shared/SectionHeader.vue'
import FeatureCard from '@/components/shared/FeatureCard.vue'

const industries = [
  {
    name: 'Education',
    desc: 'Schools, colleges and universities running every operation on Campus.',
  },
  {
    name: 'Fashion & Retail',
    desc: 'Multi-channel inventory, seasonal spikes and marketplace ops with ChannelPilot.',
  },
  {
    name: 'HVAC & Distribution',
    desc: 'Service scheduling, parts, field operations and dealer networks.',
  },
  { name: 'Modern Workplaces', desc: 'Growing teams running people operations on Workforce.' },
]
</script>

<template>
  <section class="section">
    <div class="container">
      <SectionHeader eyebrow="Industries" title="Built for complex operations." class="fade-in">
        Especially powerful for organizations dealing with complex supply chains, high transaction
        volumes and multi-system integrations.
      </SectionHeader>

      <div class="lf-cols lf-cols--4">
        <FeatureCard
          v-for="(industry, i) in industries"
          :key="industry.name"
          :title="industry.name"
          class="fade-in"
          :style="{ transitionDelay: `${i * 0.06}s` }"
        >
          {{ industry.desc }}
        </FeatureCard>
      </div>
    </div>
  </section>
</template>
