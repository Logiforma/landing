<script setup lang="ts">
import { RouterLink, useRoute } from 'vue-router'

defineProps<{
  open: boolean
  navLinks: { name: string; path: string }[]
  products: { name: string; desc: string; path: string }[]
  authUrl: string
}>()
const emit = defineEmits(['close'])
const route = useRoute()
</script>

<template>
  <Transition name="overlay">
    <div v-if="open" class="mobile-overlay" @click.self="emit('close')">
      <div class="overlay-panel">
        <div class="overlay-section">
          <span class="overlay-section-title">Products</span>
          <RouterLink
            v-for="p in products"
            :key="p.name"
            :to="p.path"
            class="overlay-product"
            @click="emit('close')"
          >
            <span class="overlay-product-name">{{ p.name }}</span>
            <span class="overlay-product-desc">{{ p.desc }}</span>
          </RouterLink>
        </div>

        <div class="overlay-section overlay-section-links">
          <RouterLink
            v-for="link in navLinks.slice(1)"
            :key="link.path"
            :to="link.path"
            class="overlay-link"
            :class="{ active: route.path === link.path }"
            @click="emit('close')"
          >
            {{ link.name }}
          </RouterLink>
        </div>

        <a :href="authUrl" class="btn btn-outline overlay-cta" @click="emit('close')">Log in</a>
        <RouterLink to="/contact" class="btn btn-accent overlay-cta" @click="emit('close')">
          Get a demo
        </RouterLink>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.mobile-overlay {
  position: fixed;
  inset: 0;
  z-index: 999;
  background: rgba(15, 23, 42, 0.4);
}

.overlay-panel {
  position: absolute;
  top: var(--nav-height);
  left: 0;
  right: 0;
  background: var(--color-white);
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  border-bottom: 1px solid var(--color-border);
  max-height: calc(100vh - var(--nav-height));
  overflow-y: auto;
}

.overlay-section {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.overlay-section-title {
  font-size: 0.7rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: var(--color-text-dim);
  padding: 0 12px;
  margin-bottom: 6px;
}

.overlay-product {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 12px;
  border-radius: var(--radius-sm);
  transition: background var(--transition);
}
.overlay-product:hover { background: var(--color-bg-soft); }

.overlay-product-name {
  font-size: 0.9375rem;
  font-weight: 600;
  color: var(--color-text);
}

.overlay-product-desc {
  font-size: 0.8125rem;
  color: var(--color-text-muted);
}

.overlay-section-links {
  border-top: 1px solid var(--color-border);
  padding-top: 16px;
}

.overlay-link {
  padding: 12px;
  font-size: 1rem;
  font-weight: 500;
  color: var(--color-text);
  border-radius: var(--radius-sm);
  transition: background var(--transition);
}
.overlay-link:hover,
.overlay-link.active {
  background: var(--color-bg-soft);
}

.overlay-cta {
  margin-top: 8px;
  padding: 14px 24px;
}

.overlay-enter-active,
.overlay-leave-active {
  transition: opacity 0.2s ease;
}
.overlay-enter-from,
.overlay-leave-to { opacity: 0; }
</style>
