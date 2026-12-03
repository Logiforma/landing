<script setup lang="ts">
import SectionHeader from '@/components/shared/SectionHeader.vue'
import FeatureCard from '@/components/shared/FeatureCard.vue'

const pillars = [
  {
    title: 'Connected applications',
    desc: 'Every tool in your enterprise communicates seamlessly — no brittle middleware, no custom glue code.',
  },
  {
    title: 'Intelligent automation',
    desc: 'Streamline repetitive tasks and free your teams with AI-driven, workflow-aware automation.',
  },
  {
    title: 'Reliable data pipelines',
    desc: 'Clean, real-time information flowing across your business from one unified data layer.',
  },
]
</script>

<template>
  <section class="section section--band">
    <div class="container">
      <SectionHeader eyebrow="Why Logiforma" title="Built on three pillars." class="fade-in">
        We engineer for reliability, performance and clarity — so your team can focus on the work
        that matters.
      </SectionHeader>

      <div class="lf-cols lf-cols--3">
        <FeatureCard
          v-for="(p, i) in pillars"
          :key="p.title"
          :num="`0${i + 1}`"
          :title="p.title"
          class="fade-in"
          :style="{ transitionDelay: `${i * 0.08}s` }"
        >
          {{ p.desc }}
        </FeatureCard>
      </div>
    </div>
  </section>
</template>
