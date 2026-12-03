<script setup lang="ts">
import CtaCard from '@/components/shared/CtaCard.vue'
import RouteButton from '@/components/shared/RouteButton.vue'
</script>

<template>
  <section class="section">
    <div class="container">
      <CtaCard title="Ready to modernize your enterprise applications?" class="fade-in">
        Get a personalized walkthrough of the products that fit your business.
        <template #actions>
          <RouteButton to="/contact" variant="primary">Get a demo</RouteButton>
          <RouteButton to="/pricing" variant="secondary">See pricing</RouteButton>
        </template>
      </CtaCard>
    </div>
  </section>
</template>
