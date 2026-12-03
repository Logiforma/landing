<script setup lang="ts">
import { EcoKpi } from 'vue-ecosphere'

defineProps<{ metrics: { value: string; label: string }[] }>()
</script>

<template>
  <section class="lf-metrics">
    <div class="container">
      <div class="kpis">
        <EcoKpi
          v-for="m in metrics"
          :key="m.label"
          :label="m.label"
          :value="m.value"
          class="fade-in"
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
.lf-metrics {
  padding-top: var(--sp-40);
}
</style>
