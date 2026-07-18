<script setup lang="ts">
import { ref } from 'vue'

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
</script>

<template>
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
          <input id="name" v-model="form.name" type="text" placeholder="Your name" required autocomplete="name" />
        </div>
        <div class="form-group">
          <label for="email">Email</label>
          <input id="email" v-model="form.email" type="email" placeholder="you@company.com" required autocomplete="email" />
        </div>
      </div>

      <div class="form-row">
        <div class="form-group">
          <label for="company">Company</label>
          <input id="company" v-model="form.company" type="text" placeholder="Your company" autocomplete="organization" />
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

      <button type="submit" class="btn btn-accent submit-btn">Send message</button>
    </form>
  </div>
</template>

<style scoped>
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
  .form-row { grid-template-columns: 1fr; }
  .contact-form-wrapper { padding: 28px; }
}
</style>
