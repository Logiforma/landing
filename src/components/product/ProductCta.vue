<script setup lang="ts">
import CtaCard from '@/components/shared/CtaCard.vue'
import RouteButton from '@/components/shared/RouteButton.vue'

defineProps<{ name: string }>()
</script>

<template>
  <section class="section">
    <div class="container">
      <CtaCard :title="`Ready to see ${name} in action?`" class="fade-in">
        Get a personalized walkthrough tailored to your operations.
        <template #actions>
          <RouteButton to="/contact" variant="primary">Get a demo</RouteButton>
          <RouteButton to="/pricing" variant="secondary">See pricing</RouteButton>
        </template>
      </CtaCard>
    </div>
  </section>
</template>
