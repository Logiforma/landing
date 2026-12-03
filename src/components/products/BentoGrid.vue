<script setup lang="ts">
import { getProductById } from '@/data/products'
import SectionHeader from '@/components/shared/SectionHeader.vue'
import BentoCard from './BentoCard.vue'
import CampusArt from './art/CampusArt.vue'
import ChannelPilotArt from './art/ChannelPilotArt.vue'
import WorkforceArt from './art/WorkforceArt.vue'
import NexusArt from './art/NexusArt.vue'
import ForgeArt from './art/ForgeArt.vue'

// Each product on its own canvas with a custom illustration.
const items = [
  { product: getProductById('campus')!, art: CampusArt },
  { product: getProductById('channelpilot')!, art: ChannelPilotArt },
  { product: getProductById('workforce')!, art: WorkforceArt },
  { product: getProductById('nexus')!, art: NexusArt },
  { product: getProductById('forge')!, art: ForgeArt, wide: true },
]
</script>

<template>
  <section class="section">
    <div class="container">
      <SectionHeader eyebrow="Products" title="Pick a product. Or run them all." class="fade-in" />

      <div class="lf-bento-grid">
        <BentoCard
          v-for="it in items"
          :key="it.product.id"
          :product="it.product"
          :wide="it.wide"
          :class="{ 'lf-bento-grid__wide': it.wide }"
        >
          <component :is="it.art" />
        </BentoCard>
      </div>
    </div>
  </section>
</template>

<style scoped>
.lf-bento-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--sp-24);
}

.lf-bento-grid__wide {
  grid-column: 1 / -1;
}

@media (max-width: 980px) {
  .lf-bento-grid {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
