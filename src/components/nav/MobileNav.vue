<script setup lang="ts">
import { EcoButton, EcoDrawer, EcoNavItem, EcoNavSection } from 'vue-ecosphere'
import RouteButton from '@/components/shared/RouteButton.vue'
import { productIcon } from '@/components/productIcons'

defineProps<{
  navLinks: { name: string; path: string }[]
  products: { id: string; name: string; desc: string; path: string }[]
  authUrl: string
}>()

const open = defineModel<boolean>('open', { default: false })

function close() {
  open.value = false
}
</script>

<template>
  <EcoDrawer v-model:open="open" title="Menu">
    <nav class="lf-mobile-nav" aria-label="Primary">
      <EcoNavSection label="Products" />
      <EcoNavItem
        v-for="p in products"
        :key="p.path"
        :to="p.path"
        :icon="productIcon(p.id)"
        :label="p.name"
        @click="close"
      />

      <EcoNavSection label="Company" />
      <EcoNavItem
        v-for="link in navLinks.slice(1)"
        :key="link.path"
        :to="link.path"
        :label="link.name"
        exact
        @click="close"
      />

      <div class="lf-mobile-nav__ctas">
        <EcoButton variant="secondary" wide :href="authUrl" @click="close">Log in</EcoButton>
        <RouteButton to="/contact" variant="primary" wide @click="close">Get a demo</RouteButton>
      </div>
    </nav>
  </EcoDrawer>
</template>

<style scoped>
.lf-mobile-nav {
  display: flex;
  flex-direction: column;
  gap: var(--sp-2);
}

.lf-mobile-nav__ctas {
  display: flex;
  flex-direction: column;
  gap: var(--gap-inline);
  margin-top: var(--sp-24);
}
</style>
