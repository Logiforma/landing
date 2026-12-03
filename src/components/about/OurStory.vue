<script setup lang="ts">
import { EcoCard } from 'vue-ecosphere'
import SectionHeader from '@/components/shared/SectionHeader.vue'
</script>

<template>
  <section class="section">
    <div class="container">
      <div class="lf-two-col">
        <div class="lf-two-col__text fade-in">
          <SectionHeader
            eyebrow="Our Story"
            title="Built to solve real complexity."
            align="start"
          />
          <p class="body">
            Logiforma was founded to address the growing complexity in enterprise operations. As
            organizations adopt more systems, integrations and data sources, traditional tools
            struggle to keep up.
          </p>
          <p class="body">
            We build a centralized digital layer — a unified platform that hosts the products your
            business actually runs on, integrates them, and turns their data into clarity.
          </p>
        </div>
        <div class="lf-two-col__cards fade-in">
          <EcoCard eyebrow="Vision">
            <p class="body">
              To become the digital backbone for enterprise operations — redefining how
              organizations build, connect and run their business applications.
            </p>
          </EcoCard>
          <EcoCard eyebrow="Mission">
            <p class="body">
              To empower enterprises with unified platforms that turn complex data into actionable
              insight, enabling faster decisions and sustainable growth.
            </p>
          </EcoCard>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.lf-two-col {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--sp-56);
  align-items: start;
}

.lf-two-col__text {
  display: flex;
  flex-direction: column;
  gap: var(--sp-16);
}

.lf-two-col__cards {
  display: flex;
  flex-direction: column;
  gap: var(--gap-card);
}

@media (max-width: 880px) {
  .lf-two-col {
    grid-template-columns: 1fr;
    gap: var(--sp-40);
  }
}
</style>
