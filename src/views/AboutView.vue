<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'
import { RouterLink } from 'vue-router'

const values = [
  { title: 'Innovation', desc: 'Leveraging AI and modern engineering to drive real transformation.' },
  { title: 'Customer-centricity', desc: 'Designing solutions around real workflows, not generic templates.' },
  { title: 'Integrity & security', desc: 'GDPR and DPDP-aligned practices baked into every product.' },
  { title: 'Scalability', desc: 'Systems that grow with your business — through 20x demand spikes and beyond.' },
  { title: 'Efficiency', desc: 'Measurable cost savings and productivity improvements you can defend.' },
]

const approach = [
  'Map your existing business workflows.',
  'Identify inefficiencies and bottlenecks.',
  'Design optimized workflows aligned with real operations.',
  'Deliver dashboards focused on the KPIs that matter.',
]

const goals = [
  'Expanding AI-driven analytics and predictive intelligence.',
  'Strengthening integrations across emerging technologies.',
  'Scaling our presence across new industries and markets.',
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
  <div class="about-page">
    <section class="page-hero">
      <div class="container">
        <span class="section-label fade-in">About</span>
        <h1 class="page-hero-title fade-in">
          Building the digital backbone<br />for modern enterprises.
        </h1>
        <p class="page-hero-desc fade-in">
          Logiforma is a next-generation platform provider focused on transforming enterprise
          operations through intelligent automation, seamless integrations and trustworthy data.
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="two-col">
          <div class="col-content fade-in">
            <span class="section-label">Our Story</span>
            <h2 class="section-title">Built to solve real complexity.</h2>
            <p class="body-text">
              Logiforma was founded to address the growing complexity in enterprise operations.
              As organizations adopt more systems, integrations and data sources, traditional
              tools struggle to keep up.
            </p>
            <p class="body-text">
              We build a centralized digital layer — a unified platform that hosts the products
              your business actually runs on, integrates them, and turns their data into clarity.
            </p>
          </div>
          <div class="col-visual fade-in">
            <div class="vision-card">
              <h3>Vision</h3>
              <p>
                To become the digital backbone for enterprise operations — redefining how
                organizations build, connect and run their business applications.
              </p>
            </div>
            <div class="vision-card">
              <h3>Mission</h3>
              <p>
                To empower enterprises with unified platforms that turn complex data into
                actionable insight, enabling faster decisions and sustainable growth.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section values">
      <div class="container">
        <header class="section-header fade-in">
          <span class="section-label">Core Values</span>
          <h2 class="section-title">What drives us.</h2>
        </header>
        <div class="values-grid">
          <article
            v-for="(v, i) in values"
            :key="v.title"
            class="value-card fade-in"
            :style="{ transitionDelay: `${i * 0.06}s` }"
          >
            <span class="value-num">{{ String(i + 1).padStart(2, '0') }}</span>
            <h3 class="value-title">{{ v.title }}</h3>
            <p class="value-desc">{{ v.desc }}</p>
          </article>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="two-col">
          <div class="col-content fade-in">
            <span class="section-label">Our Approach</span>
            <h2 class="section-title">Process-first methodology.</h2>
            <p class="body-text">
              We understand your business before writing a line of code. The result: solutions
              that are technically robust and practically effective.
            </p>
          </div>
          <div class="col-content fade-in">
            <ol class="approach-list">
              <li v-for="(step, i) in approach" :key="i" class="approach-item">
                <span class="approach-num">{{ i + 1 }}</span>
                <span>{{ step }}</span>
              </li>
            </ol>
          </div>
        </div>
      </div>
    </section>

    <section class="section future">
      <div class="container">
        <header class="section-header fade-in">
          <span class="section-label">Looking Ahead</span>
          <h2 class="section-title">Strategic direction.</h2>
          <p class="section-subtitle">
            We continuously enhance our platform to stay ahead of the evolving enterprise landscape.
          </p>
        </header>
        <div class="goals-grid">
          <div
            v-for="(goal, i) in goals"
            :key="i"
            class="goal-card fade-in"
            :style="{ transitionDelay: `${i * 0.08}s` }"
          >
            <span class="goal-arrow" aria-hidden="true">→</span>
            <p>{{ goal }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="inline-cta fade-in">
          <div>
            <h3>Want to see what we&rsquo;re building?</h3>
            <p>Take a tour of the products that run on Logiforma.</p>
          </div>
          <RouterLink to="/products" class="btn btn-accent">Explore products</RouterLink>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.page-hero {
  padding: calc(var(--nav-height) + 80px) 0 64px;
  border-bottom: 1px solid var(--color-border);
  background: linear-gradient(180deg, var(--color-bg-soft) 0%, var(--color-white) 100%);
}

.page-hero-title {
  font-size: clamp(2.25rem, 5vw, 3.5rem);
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -0.03em;
  margin-bottom: 20px;
  color: var(--color-text);
}

.page-hero-desc {
  font-size: 1.125rem;
  color: var(--color-text-muted);
  max-width: 640px;
  line-height: 1.65;
}

.two-col {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 64px;
  align-items: start;
}

.body-text {
  font-size: 1rem;
  color: var(--color-text-muted);
  line-height: 1.75;
  margin-bottom: 16px;
}

.vision-card {
  background: var(--color-white);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  padding: 28px 28px;
  margin-bottom: 16px;
  box-shadow: var(--shadow-sm);
}

.vision-card h3 {
  font-size: 0.7rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.14em;
  color: var(--color-accent);
  margin-bottom: 10px;
}

.vision-card p {
  font-size: 0.95rem;
  color: var(--color-text-secondary);
  line-height: 1.65;
}

.values { background: var(--color-bg-soft); }

.section-header {
  text-align: center;
  max-width: 640px;
  margin: 0 auto 48px;
}
.section-header .section-subtitle { margin: 0 auto; }

.values-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 16px;
}

.value-card {
  padding: 28px;
  background: var(--color-white);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  transition: all var(--transition);
}

.value-card:hover {
  border-color: var(--color-border-strong);
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
}

.value-num {
  display: inline-block;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--color-accent);
  margin-bottom: 14px;
}

.value-title {
  font-size: 1.0625rem;
  font-weight: 700;
  color: var(--color-text);
  margin-bottom: 6px;
}

.value-desc {
  font-size: 0.875rem;
  color: var(--color-text-muted);
  line-height: 1.6;
}

.approach-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.approach-item {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 18px 22px;
  background: var(--color-white);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  font-size: 0.95rem;
  color: var(--color-text-secondary);
}

.approach-num {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: var(--color-accent-soft);
  color: var(--color-accent);
  font-size: 0.8125rem;
  font-weight: 700;
  flex-shrink: 0;
}

.future { background: var(--color-bg-soft); }

.goals-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

.goal-card {
  padding: 28px;
  background: var(--color-white);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  transition: all var(--transition);
}

.goal-card:hover {
  border-color: var(--color-border-strong);
  box-shadow: var(--shadow-md);
}

.goal-arrow {
  display: block;
  color: var(--color-accent);
  font-size: 1.25rem;
  font-weight: 700;
  margin-bottom: 10px;
}

.goal-card p {
  font-size: 0.95rem;
  color: var(--color-text-secondary);
  line-height: 1.6;
}

.inline-cta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 36px 40px;
  background: var(--color-white);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  gap: 24px;
  box-shadow: var(--shadow-sm);
}

.inline-cta h3 {
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--color-text);
  margin-bottom: 6px;
}

.inline-cta p {
  font-size: 0.9375rem;
  color: var(--color-text-muted);
}

@media (max-width: 880px) {
  .two-col { grid-template-columns: 1fr; gap: 40px; }
  .goals-grid { grid-template-columns: 1fr; }
  .inline-cta { flex-direction: column; text-align: center; padding: 28px 24px; }
}
</style>
