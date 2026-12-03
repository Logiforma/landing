<script setup lang="ts">
import { computed, ref } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { EcoButton, EcoIcon, EcoMenu } from 'vue-ecosphere'
import ProductIcon from '@/components/ProductIcon.vue'

defineProps<{
  navLinks: { name: string; path: string }[]
  products: { id: string; name: string; desc: string; path: string }[]
  authUrl: string
}>()

const route = useRoute()
const productsOpen = ref(false)
const inProducts = computed(() => route.path.startsWith('/products'))
</script>

<template>
  <nav class="lf-desktop-nav" aria-label="Primary">
    <EcoMenu v-model:open="productsOpen" wide>
      <template #trigger="{ attrs }">
        <EcoButton
          v-bind="attrs"
          variant="tertiary"
          icon-end="arrow-down-s-line"
          :aria-current="inProducts ? 'true' : undefined"
        >
          Products
        </EcoButton>
      </template>
      <template #default="{ close }">
        <RouterLink
          v-for="p in products"
          :key="p.path"
          :to="p.path"
          class="menu__opt menu__opt--ver"
          role="menuitem"
          tabindex="-1"
          @click="close()"
        >
          <ProductIcon :id="p.id" />
          <span class="lbl"
            ><b>{{ p.name }}</b
            ><br />{{ p.desc }}</span
          >
        </RouterLink>
        <div class="menu__sep" role="separator"></div>
        <RouterLink to="/products" class="menu__opt" role="menuitem" tabindex="-1" @click="close()">
          <EcoIcon name="layout-grid-line" />
          <span class="lbl">All products</span>
        </RouterLink>
      </template>
    </EcoMenu>

    <EcoButton
      v-for="link in navLinks.slice(1)"
      :key="link.path"
      :to="link.path"
      variant="tertiary"
    >
      {{ link.name }}
    </EcoButton>

    <span class="lf-desktop-nav__ctas">
      <EcoButton variant="secondary" :href="authUrl">Log in</EcoButton>
      <EcoButton to="/contact" variant="primary">Get a demo</EcoButton>
    </span>
  </nav>
</template>

<style scoped>
.lf-desktop-nav {
  display: flex;
  align-items: center;
  gap: var(--sp-4);
}

.lf-desktop-nav__ctas {
  display: inline-flex;
  gap: var(--gap-inline);
  margin-left: var(--sp-12);
}

/*
 * Ecosphere marks the current page's tertiary button (`aria-current="page"`). The Products
 * trigger marks the whole section with aria-current="true", which that rule does not cover,
 * so it gets the same look here.
 */
.lf-desktop-nav :deep(.btn--tertiary[aria-current='true']) {
  background: var(--surface-sunken);
  color: var(--text-primary);
}

@media (max-width: 880px) {
  .lf-desktop-nav {
    display: none;
  }
}
</style>
