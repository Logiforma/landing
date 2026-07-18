<script setup lang="ts">
import { computed, ref, onMounted, onUnmounted } from 'vue'
import { RouterLink } from 'vue-router'
import DesktopNav from './nav/DesktopNav.vue'
import MobileNav from './nav/MobileNav.vue'

const scrolled = ref(false)
const mobileOpen = ref(false)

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

      <DesktopNav :nav-links="navLinks" :products="products" :auth-url="authUrl" />

      <button
        class="mobile-toggle"
        :class="{ active: mobileOpen }"
        aria-label="Toggle navigation"
        :aria-expanded="mobileOpen"
        @click="mobileOpen = !mobileOpen"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>
    </div>
  </header>

  <MobileNav
    :open="mobileOpen"
    :nav-links="navLinks"
    :products="products"
    :auth-url="authUrl"
    @close="closeMobile"
  />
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

@media (max-width: 880px) {
  .mobile-toggle { display: flex; }
}
</style>
