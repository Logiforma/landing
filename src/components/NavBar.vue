<script setup lang="ts">
import { computed, ref, onMounted, onUnmounted } from 'vue'
import { RouterLink } from 'vue-router'
import { EcoIconButton } from 'vue-ecosphere'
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
  {
    id: 'campus',
    name: 'Campus',
    desc: 'ERP for schools, colleges & universities',
    path: '/products/campus',
  },
  {
    id: 'channelpilot',
    name: 'ChannelPilot',
    desc: 'Channel planning for Infor M3',
    path: '/products/channelpilot',
  },
  {
    id: 'workforce',
    name: 'Workforce',
    desc: 'Modern HR & people operations',
    path: '/products/workforce',
  },
  {
    id: 'nexus',
    name: 'Nexus',
    desc: 'Connective tissue for enterprise data',
    path: '/products/nexus',
  },
  { id: 'forge', name: 'Forge', desc: 'Bespoke solutions on our cloud', path: '/products/forge' },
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
  <header class="lf-topbar" :class="{ 'lf-topbar--scrolled': scrolled }">
    <div class="container lf-topbar__in">
      <RouterLink to="/" class="lf-topbar__logo" @click="closeMobile">
        <img
          src="/logo-transparent/Logo%20-%20Text%20-%20Light.png"
          alt="Logiforma"
          class="lf-topbar__img"
          width="140"
          height="32"
        />
      </RouterLink>

      <DesktopNav :nav-links="navLinks" :products="products" :auth-url="authUrl" />

      <div class="lf-topbar__toggle">
        <EcoIconButton
          icon="menu-line"
          label="Toggle navigation"
          :aria-expanded="mobileOpen"
          @click="mobileOpen = !mobileOpen"
        />
      </div>
    </div>
  </header>

  <MobileNav
    v-model:open="mobileOpen"
    :nav-links="navLinks"
    :products="products"
    :auth-url="authUrl"
  />
</template>

<style scoped>
.lf-topbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 40;
  height: var(--topbar-h);
  background: var(--veil);
  backdrop-filter: blur(12px) saturate(160%);
  -webkit-backdrop-filter: blur(12px) saturate(160%);
  border-bottom: 1px solid transparent;
  transition: border-color var(--dur-hover) var(--ease-ui);
}

.lf-topbar--scrolled {
  border-bottom-color: var(--border);
}

.lf-topbar__in {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--sp-16);
  height: 100%;
}

.lf-topbar__logo {
  display: flex;
  align-items: center;
  flex-shrink: 0;
}

.lf-topbar__img {
  height: 28px;
  width: auto;
}

.lf-topbar__toggle {
  display: none;
}

@media (max-width: 880px) {
  .lf-topbar__toggle {
    display: block;
  }
}
</style>
