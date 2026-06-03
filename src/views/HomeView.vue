<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'
import { RouterLink } from 'vue-router'
import { products as productData } from '@/data/products'

const products = productData.map((p) => ({
  id: p.id,
  slug: p.slug,
  eyebrow: p.eyebrow,
  name: p.name,
  tagline: p.tagline,
  desc: p.shortDesc,
  points: p.highlights,
  accent: p.accent,
  accentSoft: p.accentSoft,
  glyph: p.glyph,
}))

const stats = [
  { value: '$8K+', label: 'Monthly savings per client' },
  { value: '90%', label: 'Reduction in labor hours' },
  { value: '20x', label: 'Seasonal demand handled' },
  { value: '24/7', label: 'Enterprise-grade support' },
]

const pillars = [
  {
    title: 'Connected applications',
    desc: 'Every tool in your enterprise communicates seamlessly — no brittle middleware, no custom glue code.',
  },
  {
    title: 'Intelligent automation',
    desc: 'Streamline repetitive tasks and free your teams with AI-driven, workflow-aware automation.',
  },
  {
    title: 'Reliable data pipelines',
    desc: 'Clean, real-time information flowing across your business from one unified data layer.',
  },
]

let observer: IntersectionObserver | null = null

function setupScrollAnimations() {
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
          observer?.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.1 }
  )
  document.querySelectorAll('.fade-in').forEach((el) => observer?.observe(el))
}

onMounted(setupScrollAnimations)
onUnmounted(() => observer?.disconnect())
</script>

<template>
  <div class="home-page">
    <!-- Hero -->
    <section class="hero">
      <div class="hero-bg" aria-hidden="true"></div>
      <div class="container hero-inner">
        <span class="hero-eyebrow">
          <span class="eyebrow-dot"></span>
          The platform for modern enterprises
        </span>
        <h1 class="hero-title">
          One platform.<br />
          <span class="accent">Every business application</span> you need.
        </h1>
        <p class="hero-desc">
          Logiforma builds and operates the digital backbone for enterprises — a unified suite of products
          that connect your teams, your data and your operations.
        </p>
        <div class="hero-buttons">
          <RouterLink to="/products" class="btn btn-accent">
            Explore products
            <span aria-hidden="true">→</span>
          </RouterLink>
          <RouterLink to="/contact" class="btn btn-outline">Talk to us</RouterLink>
        </div>
        <ul class="hero-meta">
          <li>GDPR &amp; DPDP compliant</li>
          <li aria-hidden="true">·</li>
          <li>Native ERP integrations</li>
          <li aria-hidden="true">·</li>
          <li>Available on Web, iOS &amp; Android</li>
        </ul>
        <!-- Product chips -->
        <div class="hero-products">
          <RouterLink
            v-for="p in products"
            :key="p.id"
            :to="p.slug"
            class="hero-chip"
            :style="{ '--c': p.accent, '--cs': p.accentSoft }"
          >
            <span class="hero-chip-glyph">{{ p.glyph }}</span>
            <span class="hero-chip-label">{{ p.name }}</span>
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- Stats -->
    <section class="stats">
      <div class="container">
        <div class="stats-grid">
          <div v-for="stat in stats" :key="stat.label" class="stat fade-in">
            <span class="stat-value">{{ stat.value }}</span>
            <span class="stat-label">{{ stat.label }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Products -->
    <section class="products section">
      <div class="container">
        <header class="section-header fade-in">
          <span class="section-label">Our Products</span>
          <h2 class="section-title">Four products. One platform.</h2>
          <p class="section-subtitle">
            Each product is purpose-built for a domain — and built on the same modern, secure and scalable
            Logiforma platform.
          </p>
        </header>

        <div class="product-grid">
          <RouterLink
            v-for="(p, i) in products"
            :key="p.id"
            :to="p.slug"
            class="product-card fade-in"
            :style="{ '--p-accent': p.accent, '--p-soft': p.accentSoft, transitionDelay: `${i * 0.06}s` }"
          >
            <div class="card-header">
              <span class="card-glyph">{{ p.glyph }}</span>
              <span class="product-eyebrow">{{ p.eyebrow }}</span>
            </div>
            <h3 class="product-name">{{ p.name }}</h3>
            <p class="product-tagline">{{ p.tagline }}</p>
            <p class="product-desc">{{ p.desc }}</p>
            <ul class="product-points">
              <li v-for="pt in p.points" :key="pt">
                <span class="dot" aria-hidden="true"></span>{{ pt }}
              </li>
            </ul>
            <span class="product-link">
              Learn more <span aria-hidden="true">→</span>
            </span>
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- Pillars -->
    <section class="pillars section">
      <div class="container">
        <header class="section-header fade-in">
          <span class="section-label">Why Logiforma</span>
          <h2 class="section-title">Built on three pillars.</h2>
          <p class="section-subtitle">
            We engineer for reliability, performance and clarity — so your team can focus on the work that matters.
          </p>
        </header>
        <div class="pillar-grid">
          <article
            v-for="(p, i) in pillars"
            :key="p.title"
            class="pillar-card fade-in"
            :style="{ transitionDelay: `${i * 0.08}s` }"
          >
            <span class="pillar-num">0{{ i + 1 }}</span>
            <h3 class="pillar-title">{{ p.title }}</h3>
            <p class="pillar-desc">{{ p.desc }}</p>
          </article>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="cta section">
      <div class="container">
        <div class="cta-card fade-in">
          <h2 class="cta-title">Ready to modernize your enterprise applications?</h2>
          <p class="cta-desc">
            Get a personalized walkthrough of the products that fit your business.
          </p>
          <div class="cta-buttons">
            <RouterLink to="/contact" class="btn btn-accent">Get a demo</RouterLink>
            <RouterLink to="/pricing" class="btn btn-outline">See pricing</RouterLink>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* Hero — light, ambient colour bloom */
.hero {
  position: relative;
  padding: calc(var(--nav-height) + 100px) 0 80px;
  background: #ffffff;
  overflow: hidden;
  isolation: isolate;
}

/* Subtle dot grid */
.hero::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image: radial-gradient(circle, rgba(15, 23, 42, 0.08) 1px, transparent 1.2px);
  background-size: 24px 24px;
  -webkit-mask-image: radial-gradient(ellipse 85% 80% at 50% 50%, #000 20%, transparent 70%);
  mask-image: radial-gradient(ellipse 85% 80% at 50% 50%, #000 20%, transparent 70%);
  pointer-events: none;
}

/* Product-colour ambient blobs */
.hero-bg {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background:
    radial-gradient(380px 300px at 92%  8%,  rgba(245, 158,  11, 0.11), transparent 70%),
    radial-gradient(360px 280px at  6% 14%,  rgba(124,  58, 237, 0.09), transparent 70%),
    radial-gradient(420px 320px at  5% 88%,  rgba( 37,  99, 235, 0.10), transparent 70%),
    radial-gradient(380px 300px at 90% 88%,  rgba( 16, 185, 129, 0.10), transparent 70%),
    radial-gradient(600px 400px at 50% -5%,  rgba(214,  66,  56, 0.12), transparent 65%);
}

.hero-inner {
  position: relative;
  z-index: 1;
  text-align: center;
  max-width: 900px;
}

.hero-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 7px 16px;
  font-size: 0.8125rem;
  font-weight: 600;
  letter-spacing: 0.015em;
  color: var(--color-text-secondary);
  background: var(--color-bg-soft);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-pill);
  margin-bottom: 28px;
}

.eyebrow-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #4ade80;
  box-shadow: 0 0 0 3px rgba(74, 222, 128, 0.22);
  flex-shrink: 0;
}

.hero-title {
  font-size: clamp(2.6rem, 6.5vw, 5rem);
  font-weight: 800;
  line-height: 1.02;
  letter-spacing: -0.04em;
  color: var(--color-text);
  margin-bottom: 22px;
}

.accent {
  background: linear-gradient(120deg, #d64238 10%, #f59e0b 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  color: transparent;
}

.hero-desc {
  font-size: clamp(1rem, 1.4vw, 1.175rem);
  color: var(--color-text-muted);
  max-width: 640px;
  margin: 0 auto 36px;
  line-height: 1.65;
}

.hero-buttons {
  display: flex;
  gap: 12px;
  justify-content: center;
  flex-wrap: wrap;
  margin-bottom: 24px;
}

.hero-meta {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
  gap: 14px;
  font-size: 0.8125rem;
  color: var(--color-text-muted);
  margin-bottom: 44px;
}

/* Product chips */
.hero-products {
  display: flex;
  gap: 10px;
  justify-content: center;
  flex-wrap: wrap;
}

.hero-chip {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 14px 6px 6px;
  background: var(--cs);
  border: 1px solid color-mix(in srgb, var(--c) 22%, transparent);
  border-radius: var(--radius-pill);
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--c);
  transition: all 0.2s ease;
  text-decoration: none;
}

.hero-chip:hover {
  background: var(--c);
  color: #fff;
  transform: translateY(-2px);
  box-shadow: 0 6px 18px color-mix(in srgb, var(--c) 28%, transparent);
}

.hero-chip-glyph {
  width: 26px;
  height: 26px;
  border-radius: 50%;
  background: var(--c);
  color: #fff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 0.6875rem;
  font-weight: 800;
  letter-spacing: -0.02em;
  flex-shrink: 0;
}

.hero-chip:hover .hero-chip-glyph {
  background: rgba(255, 255, 255, 0.25);
}

.hero-chip-label {
  font-size: 0.875rem;
  font-weight: 600;
}

/* Stats */
.stats {
  padding: 56px 0;
  background: var(--color-bg-soft);
  border-top: 1px solid var(--color-border);
  border-bottom: 1px solid var(--color-border);
  position: relative;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1px;
  background: var(--color-border);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  overflow: hidden;
  box-shadow: var(--shadow-md);
}

.stat {
  background: var(--color-white);
  padding: 28px 20px;
  text-align: center;
}

.stat-value {
  display: block;
  font-size: clamp(1.5rem, 3vw, 2rem);
  font-weight: 800;
  letter-spacing: -0.025em;
  color: var(--color-text);
  margin-bottom: 6px;
}

.stat-label {
  font-size: 0.8125rem;
  color: var(--color-text-muted);
}

/* Products */
.section-header {
  text-align: center;
  max-width: 720px;
  margin: 0 auto 56px;
}
.section-header .section-subtitle { margin: 0 auto; }

.product-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

.product-card {
  display: flex;
  flex-direction: column;
  padding: 36px 32px;
  background: var(--color-white);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  transition: border-color var(--transition), transform var(--transition), box-shadow var(--transition);
  position: relative;
  overflow: hidden;
}

.product-card::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  height: 3px;
  width: 100%;
  background: linear-gradient(90deg, var(--p-accent, var(--color-accent)), transparent);
  transform: translateX(-100%);
  transition: transform 0.4s ease;
}

.product-card:hover {
  border-color: color-mix(in srgb, var(--p-accent, var(--color-accent)) 40%, var(--color-border));
  transform: translateY(-3px);
  box-shadow: var(--shadow-lg);
}

.product-card:hover::after {
  transform: translateX(0);
}

.card-header {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px 20px;
  margin: -36px -32px 24px;
  background: var(--p-soft, var(--color-bg-soft));
  border-bottom: 1px solid color-mix(in srgb, var(--p-accent, var(--color-accent)) 18%, transparent);
}

.card-glyph {
  width: 28px;
  height: 28px;
  border-radius: 8px;
  background: var(--p-accent, var(--color-accent));
  color: #fff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 0.6875rem;
  font-weight: 800;
  letter-spacing: -0.02em;
  flex-shrink: 0;
}

.product-eyebrow {
  display: inline-block;
  font-size: 0.7rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: var(--p-accent, var(--color-accent));
  margin-bottom: 0;
}

.product-name {
  font-size: 1.5rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--color-text);
  margin-bottom: 6px;
}

.product-tagline {
  font-size: 0.95rem;
  font-weight: 500;
  color: var(--color-text-secondary);
  margin-bottom: 14px;
}

.product-desc {
  font-size: 0.9375rem;
  color: var(--color-text-muted);
  line-height: 1.65;
  margin-bottom: 20px;
}

.product-points {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px 16px;
  margin-bottom: 24px;
}

.product-points li {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.85rem;
  color: var(--color-text-secondary);
}

.dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--color-accent);
  flex-shrink: 0;
}

.product-link {
  margin-top: auto;
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--color-accent);
  display: inline-flex;
  align-items: center;
  gap: 4px;
  transition: gap var(--transition);
}

.product-card:hover .product-link { gap: 8px; }

/* Pillars */
.pillars { background: var(--color-bg-soft); }

.pillar-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.pillar-card {
  padding: 32px 28px;
  background: var(--color-white);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  transition: border-color var(--transition), transform var(--transition);
}

.pillar-card:hover {
  border-color: var(--color-border-strong);
  transform: translateY(-2px);
}

.pillar-num {
  display: inline-block;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--color-accent);
  margin-bottom: 16px;
  letter-spacing: 0.05em;
}

.pillar-title {
  font-size: 1.125rem;
  font-weight: 700;
  color: var(--color-text);
  margin-bottom: 8px;
}

.pillar-desc {
  font-size: 0.9375rem;
  color: var(--color-text-muted);
  line-height: 1.65;
}

/* CTA */
.cta-card {
  text-align: center;
  padding: 72px 40px;
  background: linear-gradient(135deg, #fff5f4 0%, #fef0f0 30%, #ffffff 60%, #f0f4ff 100%);
  border: 1.5px solid rgba(214, 66, 56, 0.18);
  border-radius: var(--radius);
  position: relative;
  overflow: hidden;
}

.cta-card::before {
  content: '';
  position: absolute;
  top: -150px;
  left: 50%;
  transform: translateX(-50%);
  width: 600px;
  height: 400px;
  background: radial-gradient(ellipse, rgba(214, 66, 56, 0.10), transparent 70%);
  pointer-events: none;
}

.cta-title {
  font-size: clamp(1.6rem, 3vw, 2.25rem);
  font-weight: 800;
  letter-spacing: -0.025em;
  color: var(--color-text);
  margin-bottom: 14px;
  position: relative;
}

.cta-desc {
  font-size: 1.0625rem;
  color: var(--color-text-muted);
  margin-bottom: 28px;
  position: relative;
}

.cta-buttons {
  display: flex;
  gap: 12px;
  justify-content: center;
  flex-wrap: wrap;
  position: relative;
}

@media (max-width: 880px) {
  .product-grid { grid-template-columns: 1fr; }
  .pillar-grid { grid-template-columns: 1fr; }
  .stats-grid { grid-template-columns: repeat(2, 1fr); }
  .stat:nth-child(1), .stat:nth-child(2) { border-bottom: 1px solid var(--color-border); }
}

@media (max-width: 480px) {
  .product-points { grid-template-columns: 1fr; }
}
</style>
