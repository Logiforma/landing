<script setup lang="ts">
import SectionHeader from '@/components/shared/SectionHeader.vue'
import FeatureCard from '@/components/shared/FeatureCard.vue'

const pillars = [
  {
    title: 'Connected by design',
    desc: 'Every product speaks the same data language — no glue code, no brittle sync.',
  },
  {
    title: 'AI where it matters',
    desc: 'Each product ships with an AI Pro tier purpose-built for its workflow.',
  },
  {
    title: 'Modern, secure infra',
    desc: 'GDPR & DPDP-aligned, encrypted at rest and in transit, SLA-backed uptime.',
  },
]
</script>

<template>
  <section class="section section--band">
    <div class="container">
      <SectionHeader
        eyebrow="The Platform"
        title="One foundation. Compounding value."
        class="fade-in"
      >
        Every Logiforma product is built on the same modern stack — so adopting one makes the next
        faster, cheaper and smarter.
      </SectionHeader>

      <div class="lf-cols lf-cols--3">
        <FeatureCard
          v-for="(p, i) in pillars"
          :key="p.title"
          :num="`0${i + 1}`"
          :title="p.title"
          class="fade-in"
          :style="{ transitionDelay: `${i * 0.06}s` }"
        >
          {{ p.desc }}
        </FeatureCard>
      </div>
    </div>
  </section>
</template>
