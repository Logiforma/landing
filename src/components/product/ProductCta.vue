<script setup lang="ts">
import CtaCard from '@/components/shared/CtaCard.vue'
import { EcoButton } from 'vue-ecosphere'

defineProps<{ name: string }>()
</script>

<template>
  <section class="section">
    <div class="container">
      <CtaCard :title="`Ready to see ${name} in action?`" class="fade-in">
        Get a personalized walkthrough tailored to your operations.
        <template #actions>
          <EcoButton to="/contact" variant="primary">Get a demo</EcoButton>
          <EcoButton to="/pricing" variant="secondary">See pricing</EcoButton>
        </template>
      </CtaCard>
    </div>
  </section>
</template>
