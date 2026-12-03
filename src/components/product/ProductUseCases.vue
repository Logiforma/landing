<script setup lang="ts">
import { EcoPageGrid } from 'vue-ecosphere'
import SectionHeader from '@/components/shared/SectionHeader.vue'
import FeatureCard from '@/components/shared/FeatureCard.vue'

defineProps<{ name: string; useCases: { title: string; desc: string }[] }>()
</script>

<template>
  <section class="section section--band">
    <div class="container">
      <SectionHeader eyebrow="Built for" :title="`Who runs on ${name}.`" class="fade-in" />

      <EcoPageGrid layout="3">
        <FeatureCard
          v-for="(uc, i) in useCases"
          :key="uc.title"
          :title="uc.title"
          class="fade-in"
          :style="{ transitionDelay: `${i * 0.06}s` }"
        >
          {{ uc.desc }}
        </FeatureCard>
      </EcoPageGrid>
    </div>
  </section>
</template>
