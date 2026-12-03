<script setup lang="ts">
import { useScrollReveal } from '@/composables/useScrollReveal'
import ContactHero from '@/components/contact/ContactHero.vue'
import ContactInfo from '@/components/contact/ContactInfo.vue'
import ContactForm from '@/components/contact/ContactForm.vue'

useScrollReveal()
</script>

<template>
  <div class="contact-page">
    <ContactHero />
    <section class="section">
      <div class="container">
        <div class="lf-contact-grid">
          <ContactInfo />
          <ContactForm />
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.lf-contact-grid {
  display: grid;
  grid-template-columns: 1fr 1.3fr;
  gap: var(--sp-56);
  align-items: start;
}

@media (max-width: 880px) {
  .lf-contact-grid {
    grid-template-columns: 1fr;
    gap: var(--sp-32);
  }
}
</style>
