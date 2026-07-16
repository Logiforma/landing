<script setup lang="ts">
import { computed, ref, onMounted, onUnmounted } from 'vue'
import { RouterLink, useRoute } from 'vue-router'

const route = useRoute()
const scrolled = ref(false)
const mobileOpen = ref(false)
const productsOpen = ref(false)

// Unified login lives at auth.<this apex> — env-correct on logiforma.com
// and logiforma.dev alike; local dev falls back to the dev broker.
const authUrl = computed(() => {
  const host = window.location.hostname
  if (host === 'localhost' || host === '127.0.0.1') return 'https://auth.logiforma.dev'
  return `https://auth.${host.replace(/^www\./, '')}`
})

const navLinks = [
  { name: 'Products', path: '/products' },
  { name: 'About', path: '/about' },
  { name: 'Pricing', path: '/pricing' },
  { name: 'Contact', path: '/contact' },
]

const products = [
  { name: 'Campus', desc: 'ERP for schools, colleges & universities', path: '/products/campus' },
  { name: 'ChannelPilot', desc: 'Channel planning for Infor M3', path: '/products/channelpilot' },
  { name: 'Workforce', desc: 'Modern HR & people operations', path: '/products/workforce' },
  { name: 'Nexus', desc: 'Connective tissue for enterprise data', path: '/products/nexus' },
  { name: 'Forge', desc: 'Bespoke solutions on our cloud', path: '/products/forge' },
]

function onScroll() {
  scrolled.value = window.scrollY > 12
}

function closeMobile() {
  mobileOpen.value = false
  productsOpen.value = false
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
})
</script>

<template>
  <header class="navbar" :class="{ scrolled }">
    <div class="container nav-inner">
      <RouterLink to="/" class="nav-logo" @click="closeMobile">
        <img
          src="/logo-transparent/Logo%20-%20Text%20-%20Light.png"
          alt="Logiforma"
          class="logo-img"
          width="140"
          height="32"
        />
      </RouterLink>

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
        <RouterLink to="/contact" class="btn btn-accent nav-cta">
          Get a demo
        </RouterLink>
      </nav>

      <button
        class="mobile-toggle"
        :class="{ active: mobileOpen }"
        @click="mobileOpen = !mobileOpen"
        aria-label="Toggle navigation"
        :aria-expanded="mobileOpen"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>
    </div>
  </header>

  <Transition name="overlay">
    <div v-if="mobileOpen" class="mobile-overlay" @click.self="closeMobile">
      <div class="overlay-panel">
        <div class="overlay-section">
          <span class="overlay-section-title">Products</span>
          <RouterLink
            v-for="p in products"
            :key="p.name"
            :to="p.path"
            class="overlay-product"
            @click="closeMobile"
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
            @click="closeMobile"
          >
            {{ link.name }}
          </RouterLink>
        </div>

        <a :href="authUrl" class="btn btn-outline overlay-cta" @click="closeMobile">Log in</a>
        <RouterLink to="/contact" class="btn btn-accent overlay-cta" @click="closeMobile">
          Get a demo
        </RouterLink>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  height: var(--nav-height);
  transition: background var(--transition), border-color var(--transition), backdrop-filter var(--transition);
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(12px) saturate(160%);
  -webkit-backdrop-filter: blur(12px) saturate(160%);
  border-bottom: 1px solid transparent;
}

.navbar.scrolled {
  background: rgba(255, 255, 255, 0.92);
  border-bottom-color: var(--color-border);
  box-shadow: var(--shadow-sm);
}

.nav-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 100%;
}

.nav-logo {
  display: flex;
  align-items: center;
  flex-shrink: 0;
}

.logo-img {
  height: 28px;
  width: auto;
}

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

/* Hamburger */
.mobile-toggle {
  display: none;
  flex-direction: column;
  gap: 5px;
  padding: 8px;
  z-index: 1001;
}

.mobile-toggle span {
  display: block;
  width: 22px;
  height: 2px;
  background: var(--color-text);
  transition: all var(--transition);
  border-radius: 1px;
}

.mobile-toggle.active span:nth-child(1) {
  transform: rotate(45deg) translate(5px, 5px);
}
.mobile-toggle.active span:nth-child(2) { opacity: 0; }
.mobile-toggle.active span:nth-child(3) {
  transform: rotate(-45deg) translate(5px, -5px);
}

/* Mobile overlay */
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

@media (max-width: 880px) {
  .desktop-links { display: none; }
  .mobile-toggle { display: flex; }
}
</style>
