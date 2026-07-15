<script setup lang="ts">
import { RouterLink } from 'vue-router'

const currentYear = new Date().getFullYear()

const links = {
  products: [
    { name: 'Campus', path: '/products/campus' },
    { name: 'ChannelPilot', path: '/products/channelpilot' },
    { name: 'Workforce', path: '/products/workforce' },
    { name: 'Nexus', path: '/products/nexus' },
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
  <footer class="footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <RouterLink to="/" class="footer-logo-link">
            <img
              src="/logo-transparent/Logo%20-%20Text%20-%20Light.png"
              alt="Logiforma"
              class="footer-logo"
            />
          </RouterLink>
          <p class="footer-desc">
            A unified platform for the business applications that power modern enterprises —
            from schools to supply chains.
          </p>
          <address class="footer-address">
            Logiforma Private Limited,<br />
            WeWork — Manyata Redwood, 9th Floor, Block D3,<br />
            Manyata Tech Park, Bangalore — 560045, Karnataka, India
          </address>
        </div>

        <div class="footer-col">
          <h4 class="footer-heading">Products</h4>
          <ul>
            <li v-for="link in links.products" :key="link.name">
              <RouterLink :to="link.path" class="footer-link">{{ link.name }}</RouterLink>
            </li>
          </ul>
        </div>

        <div class="footer-col">
          <h4 class="footer-heading">Company</h4>
          <ul>
            <li v-for="link in links.company" :key="link.name">
              <RouterLink :to="link.path" class="footer-link">{{ link.name }}</RouterLink>
            </li>
          </ul>
        </div>

        <div class="footer-col">
          <h4 class="footer-heading">Legal</h4>
          <ul>
            <li v-for="link in links.legal" :key="link.name">
              <RouterLink :to="link.path" class="footer-link">{{ link.name }}</RouterLink>
            </li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <p>&copy; {{ currentYear }} Logiforma. All rights reserved.</p>
        <p class="compliance">GDPR &amp; DPDP compliant</p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  border-top: 1px solid var(--color-border);
  padding: 72px 0 32px;
  background: var(--color-bg-soft);
}

.footer-grid {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr;
  gap: 48px;
  margin-bottom: 56px;
}

.footer-brand {
  max-width: 360px;
}

.footer-logo {
  height: 28px;
  width: auto;
  margin-bottom: 20px;
}

.footer-desc {
  font-size: 0.9375rem;
  color: var(--color-text-muted);
  line-height: 1.7;
  margin-bottom: 20px;
}

.footer-address {
  font-style: normal;
  font-size: 0.8125rem;
  color: var(--color-text-dim);
  line-height: 1.7;
}

.footer-heading {
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: var(--color-text);
  margin-bottom: 18px;
}

.footer-col ul {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.footer-link {
  font-size: 0.9rem;
  color: var(--color-text-muted);
  transition: color var(--transition);
}

.footer-link:hover { color: var(--color-text); }

.footer-bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 24px;
  border-top: 1px solid var(--color-border);
  font-size: 0.8125rem;
  color: var(--color-text-dim);
}

.compliance {
  font-weight: 500;
}

@media (max-width: 880px) {
  .footer-grid {
    grid-template-columns: 1fr 1fr;
    gap: 40px 32px;
  }
  .footer-brand { grid-column: 1 / -1; max-width: 100%; }
}

@media (max-width: 520px) {
  .footer-grid { grid-template-columns: 1fr; }
  .footer-bottom {
    flex-direction: column;
    gap: 8px;
    text-align: center;
  }
}
</style>
