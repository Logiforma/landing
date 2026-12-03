<script setup lang="ts">
import { EcoCard } from 'vue-ecosphere'
import RouteButton from '@/components/shared/RouteButton.vue'
</script>

<template>
  <section class="section section--band">
    <div class="container">
      <EcoCard class="fade-in">
        <div class="lf-ai">
          <div>
            <p class="eyebrow">AI Pro</p>
            <h2 class="display-2 lf-ai__title">AI, where it actually moves the needle.</h2>
            <p class="body-sm">
              Every product ships with an optional AI Pro tier. Campus uses AI for report cards, LMS
              tutoring and early-warning alerts on at-risk students. ChannelPilot turns demand
              sensing, allocation and scenario planning into a co-pilot for your channel team.
              Workforce automates screening, performance insights and attrition prediction. Core
              Data Platform adds anomaly detection, lineage inference and natural-language reporting
              on top of your master data.
            </p>
          </div>
          <div class="lf-ai__action">
            <RouteButton to="/contact" variant="primary">Talk to us about AI Pro</RouteButton>
          </div>
        </div>
      </EcoCard>
    </div>
  </section>
</template>

<style scoped>
.lf-ai {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: var(--sp-32);
  align-items: center;
  padding: var(--sp-16) var(--sp-8);
}

.lf-ai__title {
  margin: var(--sp-12) 0;
}

.lf-ai__action {
  display: flex;
  justify-content: flex-end;
}

@media (max-width: 880px) {
  .lf-ai {
    grid-template-columns: 1fr;
  }

  .lf-ai__action {
    justify-content: flex-start;
  }
}
</style>
