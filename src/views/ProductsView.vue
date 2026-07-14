<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'
import { RouterLink } from 'vue-router'
import { getProductById } from '@/data/products'

const campus = getProductById('campus')!
const channelpilot = getProductById('channelpilot')!
const workforce = getProductById('workforce')!
const nexus = getProductById('nexus')!
const forge = getProductById('forge')!

const industries = [
  { name: 'Education', desc: 'Schools, colleges and universities running every operation on Campus.' },
  { name: 'Fashion & Retail', desc: 'Multi-channel inventory, seasonal spikes and marketplace ops with ChannelPilot.' },
  { name: 'HVAC & Distribution', desc: 'Service scheduling, parts, field operations and dealer networks.' },
  { name: 'Modern Workplaces', desc: 'Growing teams running people operations on Workforce.' },
]

const platformCapabilities = [
  { title: 'Connected by design', desc: 'Every product speaks the same data language — no glue code, no brittle sync.' },
  { title: 'AI where it matters', desc: 'Each product ships with an AI Pro tier purpose-built for its workflow.' },
  { title: 'Modern, secure infra', desc: 'GDPR & DPDP-aligned, encrypted at rest and in transit, SLA-backed uptime.' },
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
  <div class="products-page">
    <!-- Light hero -->
    <section class="hero-light">
      <div class="hero-bg" aria-hidden="true"></div>
      <div class="container hero-inner">
        <span class="hero-pill fade-in">
          <span class="hero-pill-dot"></span>
          The Logiforma product suite
        </span>
        <h1 class="hero-title fade-in">
          Five products.<br />
          <span class="hero-grad">One unified platform.</span>
        </h1>
        <p class="hero-desc fade-in">
          Purpose-built apps for the operations that run modern businesses — schools, supply chains,
          people ops and data — connected by a single, intelligent foundation.
        </p>
        <div class="hero-cta fade-in">
          <RouterLink to="/contact" class="btn btn-accent">Get a demo <span aria-hidden="true">→</span></RouterLink>
          <RouterLink to="/pricing" class="btn btn-outline">See pricing</RouterLink>
        </div>
      </div>
    </section>

    <!-- Bento grid: 4 products, each in its own colored canvas with custom illustration -->
    <section class="bento-section">
      <div class="container">
        <header class="bento-head fade-in">
          <span class="section-label">Products</span>
          <h2 class="section-title">Pick a product. Or run them all.</h2>
        </header>

        <div class="bento">
          <!-- Campus -->
          <RouterLink
            :to="campus.slug"
            class="bento-card bento-campus fade-in"
            :style="{ '--accent': campus.accent, '--accent-soft': campus.accentSoft }"
          >
            <div class="bento-art" aria-hidden="true">
              <svg class="campus-art" viewBox="0 0 320 240" fill="none">
                <!-- buildings -->
                <rect x="40" y="120" width="64" height="80" rx="6" fill="rgba(255,255,255,0.85)" />
                <rect x="116" y="80" width="80" height="120" rx="6" fill="white" />
                <rect x="208" y="110" width="64" height="90" rx="6" fill="rgba(255,255,255,0.9)" />
                <!-- roof tower -->
                <polygon points="116,80 156,52 196,80" fill="white" />
                <rect x="148" y="44" width="16" height="14" fill="white" />
                <circle cx="156" cy="42" r="3" fill="currentColor" />
                <!-- windows -->
                <g fill="currentColor" opacity="0.7">
                  <rect x="56" y="138" width="12" height="14" rx="2" />
                  <rect x="76" y="138" width="12" height="14" rx="2" />
                  <rect x="56" y="160" width="12" height="14" rx="2" />
                  <rect x="76" y="160" width="12" height="14" rx="2" />
                  <rect x="132" y="100" width="14" height="16" rx="2" />
                  <rect x="156" y="100" width="14" height="16" rx="2" />
                  <rect x="180" y="100" width="14" height="16" rx="2" />
                  <rect x="132" y="128" width="14" height="16" rx="2" />
                  <rect x="156" y="128" width="14" height="16" rx="2" />
                  <rect x="180" y="128" width="14" height="16" rx="2" />
                  <rect x="132" y="156" width="14" height="16" rx="2" />
                  <rect x="156" y="156" width="14" height="16" rx="2" />
                  <rect x="180" y="156" width="14" height="16" rx="2" />
                  <rect x="222" y="128" width="14" height="14" rx="2" />
                  <rect x="244" y="128" width="14" height="14" rx="2" />
                  <rect x="222" y="150" width="14" height="14" rx="2" />
                  <rect x="244" y="150" width="14" height="14" rx="2" />
                </g>
                <!-- ground -->
                <rect x="0" y="200" width="320" height="40" fill="rgba(255,255,255,0.6)" />
              </svg>
            </div>
            <div class="bento-body">
              <span class="bento-eyebrow">{{ campus.eyebrow }}</span>
              <h3 class="bento-name">{{ campus.name }}</h3>
              <p class="bento-tag">{{ campus.tagline }}</p>
              <ul class="bento-points">
                <li v-for="h in campus.highlights.slice(0, 3)" :key="h">
                  <span class="tick" aria-hidden="true"></span>{{ h }}
                </li>
              </ul>
              <span class="bento-link">Explore Campus<span aria-hidden="true">→</span></span>
            </div>
          </RouterLink>

          <!-- ChannelPilot -->
          <RouterLink
            :to="channelpilot.slug"
            class="bento-card bento-channelpilot fade-in"
            :style="{ '--accent': channelpilot.accent, '--accent-soft': channelpilot.accentSoft }"
          >
            <div class="bento-art" aria-hidden="true">
              <svg class="channel-art" viewBox="0 0 320 240" fill="none">
                <!-- network nodes -->
                <g stroke="currentColor" stroke-width="2" fill="none" opacity="0.4">
                  <line x1="160" y1="120" x2="60" y2="60" />
                  <line x1="160" y1="120" x2="260" y2="60" />
                  <line x1="160" y1="120" x2="60" y2="180" />
                  <line x1="160" y1="120" x2="260" y2="180" />
                  <line x1="160" y1="120" x2="40" y2="120" />
                  <line x1="160" y1="120" x2="280" y2="120" />
                </g>
                <g fill="white" stroke="currentColor" stroke-width="2.5">
                  <circle cx="60" cy="60" r="14" />
                  <circle cx="260" cy="60" r="14" />
                  <circle cx="60" cy="180" r="14" />
                  <circle cx="260" cy="180" r="14" />
                  <circle cx="40" cy="120" r="12" />
                  <circle cx="280" cy="120" r="12" />
                </g>
                <circle cx="160" cy="120" r="28" fill="currentColor" />
                <circle cx="160" cy="120" r="20" fill="white" />
                <text x="160" y="126" text-anchor="middle" font-size="14" font-weight="800" fill="currentColor" font-family="system-ui, sans-serif">M3</text>
                <!-- bars -->
                <g fill="currentColor" opacity="0.6">
                  <rect x="30" y="210" width="6" height="14" rx="1" />
                  <rect x="42" y="200" width="6" height="24" rx="1" />
                  <rect x="54" y="206" width="6" height="18" rx="1" />
                  <rect x="66" y="195" width="6" height="29" rx="1" />
                  <rect x="78" y="208" width="6" height="16" rx="1" />
                </g>
              </svg>
            </div>
            <div class="bento-body">
              <span class="bento-eyebrow">{{ channelpilot.eyebrow }}</span>
              <h3 class="bento-name">{{ channelpilot.name }}</h3>
              <p class="bento-tag">{{ channelpilot.tagline }}</p>
              <ul class="bento-points">
                <li v-for="h in channelpilot.highlights.slice(0, 3)" :key="h">
                  <span class="tick" aria-hidden="true"></span>{{ h }}
                </li>
              </ul>
              <span class="bento-link">Explore ChannelPilot<span aria-hidden="true">→</span></span>
            </div>
          </RouterLink>

          <!-- Workforce -->
          <RouterLink
            :to="workforce.slug"
            class="bento-card bento-workforce fade-in"
            :style="{ '--accent': workforce.accent, '--accent-soft': workforce.accentSoft }"
          >
            <div class="bento-art" aria-hidden="true">
              <svg class="workforce-art" viewBox="0 0 320 240" fill="none">
                <!-- avatars -->
                <g>
                  <circle cx="80" cy="100" r="26" fill="white" />
                  <circle cx="80" cy="92" r="10" fill="currentColor" opacity="0.85" />
                  <path d="M58 116 Q80 100 102 116 L102 130 L58 130 Z" fill="currentColor" opacity="0.85" />

                  <circle cx="160" cy="80" r="32" fill="white" stroke="currentColor" stroke-width="2.5" />
                  <circle cx="160" cy="70" r="12" fill="currentColor" />
                  <path d="M133 100 Q160 80 187 100 L187 116 L133 116 Z" fill="currentColor" />

                  <circle cx="240" cy="100" r="26" fill="white" />
                  <circle cx="240" cy="92" r="10" fill="currentColor" opacity="0.85" />
                  <path d="M218 116 Q240 100 262 116 L262 130 L218 130 Z" fill="currentColor" opacity="0.85" />
                </g>
                <!-- pulse line / chart -->
                <path d="M30 180 L70 180 L90 160 L110 195 L140 170 L170 200 L200 165 L230 185 L260 170 L290 180"
                      stroke="currentColor" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round" />
                <!-- pills -->
                <rect x="40" y="200" width="60" height="14" rx="7" fill="white" stroke="currentColor" stroke-width="1.5" />
                <rect x="110" y="200" width="50" height="14" rx="7" fill="currentColor" />
                <rect x="170" y="200" width="68" height="14" rx="7" fill="white" stroke="currentColor" stroke-width="1.5" />
                <rect x="248" y="200" width="44" height="14" rx="7" fill="white" stroke="currentColor" stroke-width="1.5" />
              </svg>
            </div>
            <div class="bento-body">
              <span class="bento-eyebrow">{{ workforce.eyebrow }}</span>
              <h3 class="bento-name">{{ workforce.name }}</h3>
              <p class="bento-tag">{{ workforce.tagline }}</p>
              <ul class="bento-points">
                <li v-for="h in workforce.highlights.slice(0, 3)" :key="h">
                  <span class="tick" aria-hidden="true"></span>{{ h }}
                </li>
              </ul>
              <span class="bento-link">Explore Workforce<span aria-hidden="true">→</span></span>
            </div>
          </RouterLink>

          <!-- Nexus -->
          <RouterLink
            :to="nexus.slug"
            class="bento-card bento-nexus fade-in"
            :style="{ '--accent': nexus.accent, '--accent-soft': nexus.accentSoft }"
          >
            <div class="bento-art" aria-hidden="true">
              <svg class="nexus-art" viewBox="0 0 320 240" fill="none">
                <!-- concentric rings -->
                <g stroke="currentColor" fill="none" opacity="0.35">
                  <ellipse cx="160" cy="120" rx="120" ry="34" stroke-width="2" />
                  <ellipse cx="160" cy="120" rx="92" ry="22" stroke-width="2" />
                  <ellipse cx="160" cy="120" rx="62" ry="14" stroke-width="2" />
                </g>
                <!-- core stack -->
                <g>
                  <ellipse cx="160" cy="92" rx="48" ry="14" fill="white" stroke="currentColor" stroke-width="2" />
                  <rect x="112" y="92" width="96" height="20" fill="white" stroke="currentColor" stroke-width="2" />
                  <ellipse cx="160" cy="112" rx="48" ry="14" fill="white" stroke="currentColor" stroke-width="2" />

                  <ellipse cx="160" cy="120" rx="48" ry="14" fill="white" stroke="currentColor" stroke-width="2" />
                  <rect x="112" y="120" width="96" height="20" fill="white" stroke="currentColor" stroke-width="2" />
                  <ellipse cx="160" cy="140" rx="48" ry="14" fill="white" stroke="currentColor" stroke-width="2" />

                  <ellipse cx="160" cy="148" rx="48" ry="14" fill="currentColor" />
                </g>
                <!-- floating dots -->
                <g fill="currentColor">
                  <circle cx="50" cy="60" r="4" />
                  <circle cx="280" cy="80" r="4" />
                  <circle cx="40" cy="180" r="4" />
                  <circle cx="290" cy="170" r="4" />
                  <circle cx="100" cy="40" r="3" opacity="0.6" />
                  <circle cx="240" cy="200" r="3" opacity="0.6" />
                </g>
              </svg>
            </div>
            <div class="bento-body">
              <span class="bento-eyebrow">{{ nexus.eyebrow }}</span>
              <h3 class="bento-name">{{ nexus.name }}</h3>
              <p class="bento-tag">{{ nexus.tagline }}</p>
              <ul class="bento-points">
                <li v-for="h in nexus.highlights.slice(0, 3)" :key="h">
                  <span class="tick" aria-hidden="true"></span>{{ h }}
                </li>
              </ul>
              <span class="bento-link">Explore Nexus<span aria-hidden="true">→</span></span>
            </div>
          </RouterLink>

          <!-- Forge (bespoke — full width) -->
          <RouterLink
            :to="forge.slug"
            class="bento-card bento-forge fade-in"
            :style="{ '--accent': forge.accent, '--accent-soft': forge.accentSoft }"
          >
            <div class="bento-art" aria-hidden="true">
              <svg class="forge-art" viewBox="0 0 320 240" fill="none">
                <!-- build canvas outline -->
                <rect x="96" y="56" width="128" height="128" rx="16" fill="rgba(255,255,255,0.9)" />
                <rect x="96" y="56" width="128" height="128" rx="16" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="6 7" opacity="0.5" />
                <!-- assembled bespoke blocks -->
                <g fill="currentColor">
                  <rect x="112" y="72" width="44" height="30" rx="6" />
                  <rect x="164" y="72" width="44" height="30" rx="6" opacity="0.55" />
                  <rect x="112" y="110" width="26" height="62" rx="6" opacity="0.7" />
                  <rect x="146" y="110" width="62" height="26" rx="6" opacity="0.85" />
                  <rect x="146" y="144" width="62" height="28" rx="6" opacity="0.4" />
                </g>
                <!-- incoming modules -->
                <g fill="white" stroke="currentColor" stroke-width="2">
                  <rect x="34" y="60" width="40" height="40" rx="8" />
                  <rect x="246" y="150" width="40" height="40" rx="8" />
                  <rect x="250" y="46" width="30" height="30" rx="7" />
                  <rect x="40" y="156" width="30" height="30" rx="7" />
                </g>
                <!-- connectors -->
                <g stroke="currentColor" stroke-width="2" opacity="0.4">
                  <line x1="74" y1="80" x2="96" y2="88" />
                  <line x1="246" y1="170" x2="224" y2="150" />
                  <line x1="250" y1="61" x2="224" y2="80" />
                  <line x1="70" y1="171" x2="96" y2="152" />
                </g>
                <!-- spark -->
                <g stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
                  <line x1="160" y1="24" x2="160" y2="40" />
                  <line x1="150" y1="30" x2="170" y2="30" />
                </g>
              </svg>
            </div>
            <div class="bento-body">
              <span class="bento-eyebrow">{{ forge.eyebrow }}</span>
              <h3 class="bento-name">{{ forge.name }}</h3>
              <p class="bento-tag">{{ forge.tagline }}</p>
              <ul class="bento-points">
                <li v-for="h in forge.highlights.slice(0, 3)" :key="h">
                  <span class="tick" aria-hidden="true"></span>{{ h }}
                </li>
              </ul>
              <span class="bento-link">Explore Forge<span aria-hidden="true">→</span></span>
            </div>
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- Platform pillars -->
    <section class="section pillars">
      <div class="container">
        <header class="section-header fade-in">
          <span class="section-label">The Platform</span>
          <h2 class="section-title">One foundation. Compounding value.</h2>
          <p class="section-subtitle">
            Every Logiforma product is built on the same modern stack — so adopting one makes the next
            faster, cheaper and smarter.
          </p>
        </header>
        <div class="pillar-grid">
          <article
            v-for="(p, i) in platformCapabilities"
            :key="p.title"
            class="pillar-card fade-in"
            :style="{ transitionDelay: `${i * 0.06}s` }"
          >
            <span class="pillar-num">0{{ i + 1 }}</span>
            <h3>{{ p.title }}</h3>
            <p>{{ p.desc }}</p>
          </article>
        </div>
      </div>
    </section>

    <!-- Industries -->
    <section class="section industries">
      <div class="container">
        <header class="section-header fade-in">
          <span class="section-label">Industries</span>
          <h2 class="section-title">Built for complex operations.</h2>
          <p class="section-subtitle">
            Especially powerful for organizations dealing with complex supply chains,
            high transaction volumes and multi-system integrations.
          </p>
        </header>
        <div class="industries-grid">
          <div
            v-for="(industry, i) in industries"
            :key="industry.name"
            class="industry-card fade-in"
            :style="{ transitionDelay: `${i * 0.06}s` }"
          >
            <h3>{{ industry.name }}</h3>
            <p>{{ industry.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Inline CTA -->
    <section class="section">
      <div class="container">
        <div class="inline-cta fade-in">
          <div>
            <h3>Need help choosing the right product?</h3>
            <p>We&rsquo;ll walk you through the platform and tailor it to your operations.</p>
          </div>
          <RouterLink to="/contact" class="btn btn-accent">Talk to us</RouterLink>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* ===== Light hero ===== */
.hero-light {
  position: relative;
  padding: calc(var(--nav-height) + 96px) 0 100px;
  background: #ffffff;
  overflow: hidden;
  isolation: isolate;
}

/* Subtle dot grid */
.hero-light::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image: radial-gradient(circle, rgba(15, 23, 42, 0.08) 1px, transparent 1.2px);
  background-size: 28px 28px;
  -webkit-mask-image: radial-gradient(ellipse 80% 70% at 50% 50%, #000 20%, transparent 72%);
  mask-image: radial-gradient(ellipse 80% 70% at 50% 50%, #000 20%, transparent 72%);
  pointer-events: none;
}

/* Product-colour ambient blobs */
.hero-bg {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background:
    radial-gradient(360px 280px at 90% 10%, rgba( 37,  99, 235, 0.09), transparent 70%),
    radial-gradient(340px 260px at  8% 16%, rgba(245, 158,  11, 0.09), transparent 70%),
    radial-gradient(400px 300px at  5% 82%, rgba( 16, 185, 129, 0.08), transparent 70%),
    radial-gradient(360px 280px at 88% 82%, rgba(124,  58, 237, 0.09), transparent 70%),
    radial-gradient(560px 380px at 50% -5%, rgba(214,  66,  56, 0.11), transparent 65%);
}

.hero-inner {
  position: relative;
  z-index: 1;
  text-align: center;
  max-width: 880px;
}

.hero-pill {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 7px 16px;
  background: var(--color-bg-soft);
  border: 1px solid var(--color-border);
  border-radius: 999px;
  font-size: 0.8125rem;
  font-weight: 600;
  color: var(--color-text-secondary);
  margin-bottom: 28px;
}

.hero-pill-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #4ade80;
  box-shadow: 0 0 0 3px rgba(74, 222, 128, 0.22);
}

.hero-title {
  font-size: clamp(2.75rem, 7vw, 5rem);
  font-weight: 800;
  letter-spacing: -0.04em;
  line-height: 1.02;
  margin: 0 0 22px;
  color: var(--color-text);
}

.hero-grad {
  background: linear-gradient(120deg, #d64238 10%, #f59e0b 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  color: transparent;
}

.hero-desc {
  font-size: 1.125rem;
  color: var(--color-text-muted);
  max-width: 680px;
  margin: 0 auto 40px;
  line-height: 1.65;
}

.hero-cta {
  display: inline-flex;
  gap: 12px;
  flex-wrap: wrap;
  justify-content: center;
}

/* ===== Bento grid ===== */
.bento-section {
  padding: 96px 0;
  position: relative;
}

.bento-head {
  text-align: center;
  margin-bottom: 56px;
}
.bento-head .section-title {
  font-size: clamp(1.85rem, 3.6vw, 2.75rem);
  font-weight: 800;
  letter-spacing: -0.025em;
  color: var(--color-text);
  margin: 6px 0 0;
}

.bento {
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-template-rows: auto auto;
  gap: 24px;
}

.bento-card {
  position: relative;
  display: flex;
  flex-direction: column;
  border-radius: 28px;
  overflow: hidden;
  min-height: 460px;
  background:
    linear-gradient(180deg, var(--accent-soft) 0%, #ffffff 100%);
  border: 1px solid var(--color-border);
  box-shadow: 0 20px 50px rgba(15, 23, 42, 0.06), 0 4px 12px rgba(15, 23, 42, 0.04);
  color: var(--accent);
  transition: transform var(--transition), box-shadow var(--transition), border-color var(--transition);
}
.bento-card:hover {
  transform: translateY(-4px);
  border-color: var(--accent);
  box-shadow: 0 28px 64px rgba(15, 23, 42, 0.10), 0 8px 24px rgba(15, 23, 42, 0.06);
}

/* size variations to make it feel like a real bento */
.bento-campus      { grid-column: 1 / 2; grid-row: 1 / 2; }
.bento-channelpilot{ grid-column: 2 / 3; grid-row: 1 / 2; }
.bento-workforce   { grid-column: 1 / 2; grid-row: 2 / 3; }
.bento-nexus       { grid-column: 2 / 3; grid-row: 2 / 3; }
.bento-forge       { grid-column: 1 / 3; grid-row: 3 / 4; min-height: 0; }

/* Forge is a wide, horizontal feature card on desktop */
.bento-forge { flex-direction: row; align-items: stretch; }
.bento-forge .bento-art { width: 42%; height: auto; }
.bento-forge .bento-body { flex: 1; justify-content: center; }

.bento-art {
  position: relative;
  height: 240px;
  background: linear-gradient(135deg, var(--accent) 0%, color-mix(in srgb, var(--accent) 70%, #ffffff) 100%);
  /* Fallback for browsers without color-mix */
  background-color: var(--accent);
  overflow: hidden;
}
.bento-art::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(255, 255, 255, 0.18) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.18) 1px, transparent 1px);
  background-size: 40px 40px;
  -webkit-mask-image: radial-gradient(ellipse 70% 70% at 50% 50%, #000 30%, transparent 80%);
  mask-image: radial-gradient(ellipse 70% 70% at 50% 50%, #000 30%, transparent 80%);
  opacity: 0.7;
}
.bento-art svg {
  position: relative;
  width: 100%;
  height: 100%;
  display: block;
}
.bento-card .bento-art svg { color: var(--accent); }

.bento-body {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 28px 32px 32px;
  background: #ffffff;
  color: var(--color-text);
}

.bento-eyebrow {
  font-size: 0.7rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.14em;
  color: var(--accent);
  margin-bottom: 10px;
}
.bento-name {
  font-size: 1.875rem;
  font-weight: 800;
  letter-spacing: -0.025em;
  color: var(--color-text);
  margin-bottom: 6px;
}
.bento-tag {
  font-size: 0.9375rem;
  color: var(--color-text-muted);
  line-height: 1.55;
  margin-bottom: 18px;
}
.bento-points {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 22px;
}
.bento-points li {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 0.875rem;
  color: var(--color-text-secondary);
}
.tick {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: var(--accent-soft);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.tick::after {
  content: '';
  display: block;
  width: 4px;
  height: 7px;
  border: 2px solid var(--accent);
  border-top: 0;
  border-left: 0;
  transform: rotate(45deg) translate(0, -1px);
}
.bento-link {
  margin-top: auto;
  font-size: 0.9375rem;
  font-weight: 600;
  color: var(--accent);
  display: inline-flex;
  align-items: center;
  gap: 6px;
  transition: gap var(--transition);
}
.bento-card:hover .bento-link { gap: 12px; }

/* ===== Pillars ===== */
.pillars {
  background: linear-gradient(180deg, #ffffff 0%, var(--color-bg-soft) 100%);
  border-top: 1px solid var(--color-border);
  border-bottom: 1px solid var(--color-border);
}
.section-header {
  text-align: center;
  max-width: 720px;
  margin: 0 auto 48px;
}
.section-header .section-subtitle { margin: 0 auto; }

.pillar-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}
.pillar-card {
  background: #fff;
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  padding: 32px 28px;
  position: relative;
  overflow: hidden;
  transition: all var(--transition);
}
.pillar-card:hover {
  transform: translateY(-3px);
  border-color: var(--color-border-strong);
  box-shadow: var(--shadow-md);
}
.pillar-num {
  display: inline-block;
  font-size: 0.8125rem;
  font-weight: 800;
  letter-spacing: 0.1em;
  color: var(--color-accent);
  margin-bottom: 14px;
}
.pillar-card h3 {
  font-size: 1.25rem;
  font-weight: 700;
  margin-bottom: 8px;
  color: var(--color-text);
}
.pillar-card p {
  font-size: 0.9375rem;
  color: var(--color-text-muted);
  line-height: 1.65;
}

/* ===== Industries ===== */
.industries-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}
.industry-card {
  padding: 28px 24px;
  background: #fff;
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  transition: all var(--transition);
}
.industry-card:hover {
  border-color: var(--color-border-strong);
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
}
.industry-card h3 {
  font-size: 1.0625rem;
  font-weight: 700;
  color: var(--color-text);
  margin-bottom: 6px;
}
.industry-card p {
  font-size: 0.875rem;
  color: var(--color-text-muted);
  line-height: 1.6;
}

/* ===== Inline CTA ===== */
.inline-cta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 24px;
  padding: 40px 44px;
  background: linear-gradient(135deg, #fdecea 0%, #ffffff 60%, #e6efff 100%);
  background-color: #fdecea;
  border: 1px solid rgba(214, 66, 56, 0.22);
  border-radius: var(--radius);
  box-shadow: var(--shadow-sm);
}
.inline-cta h3 {
  font-size: 1.375rem;
  font-weight: 800;
  letter-spacing: -0.01em;
  color: var(--color-text);
  margin-bottom: 6px;
}
.inline-cta p {
  font-size: 0.9375rem;
  color: var(--color-text-muted);
}

/* ===== Responsive ===== */
@media (max-width: 980px) {
  .bento { grid-template-columns: 1fr; }
  .bento-campus, .bento-channelpilot, .bento-workforce, .bento-nexus, .bento-forge {
    grid-column: 1 / -1;
    grid-row: auto;
  }
  .bento-forge { flex-direction: column; }
  .bento-forge .bento-art { width: 100%; height: 240px; }
  .pillar-grid { grid-template-columns: 1fr; }
  .industries-grid { grid-template-columns: 1fr 1fr; }
  .inline-cta { flex-direction: column; text-align: center; padding: 32px 24px; }
}

@media (max-width: 560px) {
  .bento-card { min-height: 0; }
  .bento-art { height: 180px; }
  .bento-body { padding: 22px 24px 26px; }
  .bento-name { font-size: 1.625rem; }
  .industries-grid { grid-template-columns: 1fr; }
}

@media (prefers-reduced-motion: reduce) {
  .hero-light { animation: none; }
}
</style>
