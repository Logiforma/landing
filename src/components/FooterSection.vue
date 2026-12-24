<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { EcoLink } from 'vue-ecosphere'

const currentYear = new Date().getFullYear()

const links = {
  products: [
    { name: 'Campus', path: '/products/campus' },
    { name: 'ChannelPilot', path: '/products/channelpilot' },
    { name: 'Workforce', path: '/products/workforce' },
    { name: 'Nexus', path: '/products/nexus' },
    { name: 'Forge', path: '/products/forge' },
  ],
  company: [
    { name: 'About', path: '/about' },
    { name: 'Pricing', path: '/pricing' },
    { name: 'Contact', path: '/contact' },
  ],
  legal: [
    { name: 'Privacy Policy', path: '/privacy' },
    { name: 'Terms of Service', path: '/terms' },
  ],
}
</script>

<template>
  <footer class="lf-footer">
    <div class="container">
      <div class="lf-footer__grid">
        <div class="lf-footer__brand">
          <RouterLink to="/">
            <img
              src="/logo-transparent/Logo%20-%20Text%20-%20Light.png"
              alt="Logiforma"
              class="lf-footer__logo"
            />
          </RouterLink>
          <p class="body-sm">
            A unified platform for the business applications that power modern enterprises — from
            schools to supply chains.
          </p>
          <address class="caption lf-footer__address">
            Logiforma Private Limited,<br />
            WeWork — Manyata Redwood, 9th Floor, Block D3,<br />
            Manyata Tech Park, Bangalore — 560045, Karnataka, India
          </address>
        </div>

        <div>
          <h4 class="eyebrow lf-footer__heading">Products</h4>
          <ul class="lf-footer__links">
            <li v-for="link in links.products" :key="link.name">
              <EcoLink :to="link.path">{{ link.name }}</EcoLink>
            </li>
          </ul>
        </div>

        <div>
          <h4 class="eyebrow lf-footer__heading">Company</h4>
          <ul class="lf-footer__links">
            <li v-for="link in links.company" :key="link.name">
              <EcoLink :to="link.path">{{ link.name }}</EcoLink>
            </li>
          </ul>
        </div>

        <div>
          <h4 class="eyebrow lf-footer__heading">Legal</h4>
          <ul class="lf-footer__links">
            <li v-for="link in links.legal" :key="link.name">
              <EcoLink :to="link.path">{{ link.name }}</EcoLink>
            </li>
          </ul>
        </div>
      </div>

      <div class="caption lf-footer__bottom">
        <p>&copy; {{ currentYear }} Logiforma. All rights reserved.</p>
        <p>GDPR &amp; DPDP compliant</p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.lf-footer {
  border-top: 1px solid var(--border);
  padding: var(--sp-80) 0 var(--sp-32);
  background: var(--surface);
}

.lf-footer__grid {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr;
  gap: var(--sp-40);
  margin-bottom: var(--sp-56);
}

.lf-footer__brand {
  display: flex;
  flex-direction: column;
  gap: var(--sp-16);
  max-width: 360px;
}

.lf-footer__logo {
  height: 28px;
  width: auto;
}

.lf-footer__address {
  font-style: normal;
}

.lf-footer__heading {
  margin-bottom: var(--sp-16);
}

.lf-footer__links {
  display: flex;
  flex-direction: column;
  gap: var(--sp-12);
}

.lf-footer__bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: var(--sp-8);
  padding-top: var(--sp-24);
  border-top: 1px solid var(--border);
}

@media (max-width: 880px) {
  .lf-footer__grid {
    grid-template-columns: 1fr 1fr;
  }

  .lf-footer__brand {
    grid-column: 1 / -1;
    max-width: 100%;
  }
}

@media (max-width: 520px) {
  .lf-footer__grid {
    grid-template-columns: 1fr;
  }

  .lf-footer__bottom {
    flex-direction: column;
    text-align: center;
  }
}
</style>
