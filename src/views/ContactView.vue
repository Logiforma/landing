<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const form = ref({
  name: '',
  email: '',
  company: '',
  product: '',
  message: '',
})

const submitted = ref(false)

function handleSubmit() {
  // Replace with API integration when backend is ready
  submitted.value = true
}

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
  <div class="contact-page">
    <section class="page-hero">
      <div class="container">
        <span class="section-label fade-in">Contact</span>
        <h1 class="page-hero-title fade-in">
          Let&rsquo;s build something<br />remarkable together.
        </h1>
        <p class="page-hero-desc fade-in">
          Whether you&rsquo;re exploring our products or ready to transform your operations —
          we&rsquo;re here to help.
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="contact-grid">
          <aside class="contact-info fade-in">
            <div class="info-card">
              <h3>Start a conversation</h3>
              <p>
                Tell us about your business and we&rsquo;ll show you how Logiforma can help you
                streamline operations, reduce cost and scale with confidence.
              </p>
            </div>

            <div class="info-items">
              <div class="info-item">
                <span class="info-label">Response time</span>
                <span class="info-value">Within 24 hours</span>
              </div>
              <div class="info-item">
                <span class="info-label">Consultation</span>
                <span class="info-value">Free initial assessment</span>
              </div>
              <div class="info-item">
                <span class="info-label">Compliance</span>
                <span class="info-value">GDPR &amp; DPDP aligned</span>
              </div>
            </div>
          </aside>

          <div class="contact-form-wrapper fade-in">
            <div v-if="submitted" class="success-message">
              <div class="success-icon" aria-hidden="true">✓</div>
              <h3>Message sent</h3>
              <p>Thanks for reaching out. We&rsquo;ll get back to you within 24 hours.</p>
            </div>

            <form v-else class="contact-form" @submit.prevent="handleSubmit">
              <div class="form-row">
                <div class="form-group">
                  <label for="name">Name</label>
                  <input
                    id="name"
                    v-model="form.name"
                    type="text"
                    placeholder="Your name"
                    required
                    autocomplete="name"
                  />
                </div>
                <div class="form-group">
                  <label for="email">Email</label>
                  <input
                    id="email"
                    v-model="form.email"
                    type="email"
                    placeholder="you@company.com"
                    required
                    autocomplete="email"
                  />
                </div>
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label for="company">Company</label>
                  <input
                    id="company"
                    v-model="form.company"
                    type="text"
                    placeholder="Your company"
                    autocomplete="organization"
                  />
                </div>
                <div class="form-group">
                  <label for="product">Product of interest</label>
                  <select id="product" v-model="form.product" required>
                    <option value="" disabled>Select a product</option>
                    <option value="campus">Campus (schools & colleges)</option>
                    <option value="channelpilot">ChannelPilot (Infor M3)</option>
                    <option value="workforce">Workforce (HR & people ops)</option>
                    <option value="nexus">Nexus (data infrastructure)</option>
                    <option value="multiple">Multiple / Platform</option>
                    <option value="other">Something else</option>
                  </select>
                </div>
              </div>

              <div class="form-group">
                <label for="message">Message</label>
                <textarea
                  id="message"
                  v-model="form.message"
                  placeholder="Tell us about your project or challenge..."
                  rows="5"
                  required
                ></textarea>
              </div>

              <button type="submit" class="btn btn-accent submit-btn">
                Send message
              </button>
            </form>
          </div>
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

.contact-grid {
  display: grid;
  grid-template-columns: 1fr 1.3fr;
  gap: 56px;
  align-items: start;
}

.info-card {
  background: var(--color-white);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  padding: 28px;
  margin-bottom: 20px;
  box-shadow: var(--shadow-sm);
}

.info-card h3 {
  font-size: 1.125rem;
  font-weight: 700;
  color: var(--color-text);
  margin-bottom: 10px;
}

.info-card p {
  font-size: 0.9375rem;
  color: var(--color-text-muted);
  line-height: 1.7;
}

.info-items {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.info-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 18px;
  background: var(--color-white);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
}

.info-label {
  font-size: 0.8125rem;
  color: var(--color-text-muted);
}

.info-value {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--color-text);
}

.contact-form-wrapper {
  background: var(--color-white);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  padding: 36px;
  box-shadow: var(--shadow-sm);
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  margin-bottom: 16px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 16px;
}

.form-row .form-group {
  margin-bottom: 0;
}

label {
  font-size: 0.8125rem;
  font-weight: 600;
  color: var(--color-text);
}

input,
select,
textarea {
  width: 100%;
  padding: 12px 14px;
  font-size: 0.9375rem;
  font-family: inherit;
  color: var(--color-text);
  background: var(--color-white);
  border: 1px solid var(--color-border-light);
  border-radius: var(--radius-sm);
  transition: border-color var(--transition), box-shadow var(--transition);
  outline: none;
}

input::placeholder,
textarea::placeholder { color: var(--color-text-dim); }

input:focus,
select:focus,
textarea:focus {
  border-color: var(--color-accent);
  box-shadow: 0 0 0 3px var(--color-accent-glow);
}

select {
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%2364748b' d='M6 8L1 3h10z'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 14px center;
  padding-right: 36px;
}

textarea {
  resize: vertical;
  min-height: 120px;
}

.submit-btn {
  width: 100%;
  margin-top: 8px;
  padding: 14px 24px;
}

.success-message {
  text-align: center;
  padding: 48px 20px;
}

.success-icon {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: var(--color-accent-soft);
  color: var(--color-accent);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  font-weight: 700;
  margin: 0 auto 18px;
}

.success-message h3 {
  font-size: 1.375rem;
  font-weight: 700;
  color: var(--color-text);
  margin-bottom: 8px;
}

.success-message p {
  color: var(--color-text-muted);
}

@media (max-width: 880px) {
  .contact-grid { grid-template-columns: 1fr; gap: 32px; }
  .form-row { grid-template-columns: 1fr; }
  .contact-form-wrapper { padding: 28px; }
}
</style>
