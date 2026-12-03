<script setup lang="ts">
import { EcoKpi } from 'vue-ecosphere'

const stats = [
  { value: '$8K+', label: 'Monthly savings per client' },
  { value: '90%', label: 'Reduction in labor hours' },
  { value: '20x', label: 'Seasonal demand handled' },
  { value: '24/7', label: 'Enterprise-grade support' },
]
</script>

<template>
  <section class="section section--band lf-home-stats">
    <div class="container">
      <div class="kpis">
        <EcoKpi
          v-for="stat in stats"
          :key="stat.label"
          :label="stat.label"
          :value="stat.value"
          class="fade-in"
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
.lf-home-stats {
  padding: var(--sp-56) 0;
}
</style>
