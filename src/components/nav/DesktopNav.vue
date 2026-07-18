<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink, useRoute } from 'vue-router'

defineProps<{
  navLinks: { name: string; path: string }[]
  products: { name: string; desc: string; path: string }[]
  authUrl: string
}>()

const route = useRoute()
const productsOpen = ref(false)
</script>

<template>
  <nav class="desktop-links" aria-label="Primary">
    <div
      class="nav-item nav-item-dropdown"
      @mouseenter="productsOpen = true"
      @mouseleave="productsOpen = false"
    >
      <RouterLink to="/products" class="nav-link" :class="{ active: route.path.startsWith('/products') }">
        Products
        <span class="caret" aria-hidden="true">▾</span>
      </RouterLink>
      <Transition name="dropdown">
        <div v-if="productsOpen" class="dropdown">
          <RouterLink
            v-for="p in products"
            :key="p.name"
            :to="p.path"
            class="dropdown-item"
            @click="productsOpen = false"
          >
            <span class="dropdown-name">{{ p.name }}</span>
            <span class="dropdown-desc">{{ p.desc }}</span>
          </RouterLink>
        </div>
      </Transition>
    </div>

    <RouterLink
      v-for="link in navLinks.slice(1)"
      :key="link.path"
      :to="link.path"
      class="nav-link"
      :class="{ active: route.path === link.path }"
    >
      {{ link.name }}
    </RouterLink>

    <a :href="authUrl" class="btn btn-outline nav-cta">Log in</a>
    <RouterLink to="/contact" class="btn btn-accent nav-cta">Get a demo</RouterLink>
  </nav>
</template>

<style scoped>
.desktop-links {
  display: flex;
  align-items: center;
  gap: 4px;
}

.nav-item-dropdown {
  position: relative;
  padding-bottom: 12px;
  margin-bottom: -12px;
}

.nav-link {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 8px 14px;
  font-size: 0.9rem;
  font-weight: 500;
  color: var(--color-text-secondary);
  border-radius: var(--radius-pill);
  transition: color var(--transition), background var(--transition);
}

.nav-link:hover,
.nav-link.active {
  color: var(--color-text);
  background: var(--color-bg-soft);
}

.caret {
  font-size: 0.65rem;
  opacity: 0.6;
}

.dropdown {
  position: absolute;
  top: calc(100% + 4px);
  left: -16px;
  width: 360px;
  background: var(--color-white);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  box-shadow: var(--shadow-lg);
  padding: 8px;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.dropdown-item {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 12px 14px;
  border-radius: var(--radius-sm);
  transition: background var(--transition);
}

.dropdown-item:hover { background: var(--color-bg-soft); }

.dropdown-name {
  font-size: 0.9375rem;
  font-weight: 600;
  color: var(--color-text);
}

.dropdown-desc {
  font-size: 0.8125rem;
  color: var(--color-text-muted);
}

.dropdown-enter-active,
.dropdown-leave-active {
  transition: opacity 0.15s ease, transform 0.15s ease;
}
.dropdown-enter-from,
.dropdown-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}

.nav-cta {
  margin-left: 8px;
  padding: 9px 18px;
  font-size: 0.875rem;
}

@media (max-width: 880px) {
  .desktop-links { display: none; }
}
</style>
