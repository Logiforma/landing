<script setup lang="ts">
import { getProductById } from '@/data/products'
import BentoCard from './BentoCard.vue'
import CampusArt from './art/CampusArt.vue'
import ChannelPilotArt from './art/ChannelPilotArt.vue'
import WorkforceArt from './art/WorkforceArt.vue'
import NexusArt from './art/NexusArt.vue'
import ForgeArt from './art/ForgeArt.vue'

// Each product in its own colored canvas with a custom illustration.
const items = [
  { product: getProductById('campus')!, art: CampusArt, cls: 'bento-campus' },
  { product: getProductById('channelpilot')!, art: ChannelPilotArt, cls: 'bento-channelpilot' },
  { product: getProductById('workforce')!, art: WorkforceArt, cls: 'bento-workforce' },
  { product: getProductById('nexus')!, art: NexusArt, cls: 'bento-nexus' },
  { product: getProductById('forge')!, art: ForgeArt, cls: 'bento-forge', wide: true },
]
</script>

<template>
  <section class="bento-section">
    <div class="container">
      <header class="bento-head fade-in">
        <span class="section-label">Products</span>
        <h2 class="section-title">Pick a product. Or run them all.</h2>
      </header>

      <div class="bento">
        <BentoCard
          v-for="it in items"
          :key="it.product.id"
          :product="it.product"
          :wide="it.wide"
          :class="it.cls"
        >
          <component :is="it.art" />
        </BentoCard>
      </div>
    </div>
  </section>
</template>

<style scoped>
.bento-section {
  padding: 96px 0;
  position: relative;
}

.bento-head {
  text-align: center;
  margin-bottom: 56px;
}
.bento-head .section-title {
  font-size: clamp(1.85rem, 3.6vw, 2.75rem);
  font-weight: 800;
  letter-spacing: -0.025em;
  color: var(--color-text);
  margin: 6px 0 0;
}

.bento {
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-template-rows: auto auto;
  gap: 24px;
}

/* Size variations to make it feel like a real bento. */
.bento-campus      { grid-column: 1 / 2; grid-row: 1 / 2; }
.bento-channelpilot{ grid-column: 2 / 3; grid-row: 1 / 2; }
.bento-workforce   { grid-column: 1 / 2; grid-row: 2 / 3; }
.bento-nexus       { grid-column: 2 / 3; grid-row: 2 / 3; }
.bento-forge       { grid-column: 1 / 3; grid-row: 3 / 4; }

@media (max-width: 980px) {
  .bento { grid-template-columns: 1fr; }
  .bento-campus, .bento-channelpilot, .bento-workforce, .bento-nexus, .bento-forge {
    grid-column: 1 / -1;
    grid-row: auto;
  }
}
</style>
