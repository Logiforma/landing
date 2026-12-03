<script setup lang="ts">
import CtaCard from '@/components/shared/CtaCard.vue'
import { EcoButton } from 'vue-ecosphere'
</script>

<template>
  <section class="section">
    <div class="container">
      <CtaCard title="Ready to modernize your enterprise applications?" class="fade-in">
        Get a personalized walkthrough of the products that fit your business.
        <template #actions>
          <EcoButton to="/contact" variant="primary">Get a demo</EcoButton>
          <EcoButton to="/pricing" variant="secondary">See pricing</EcoButton>
        </template>
      </CtaCard>
    </div>
  </section>
</template>
