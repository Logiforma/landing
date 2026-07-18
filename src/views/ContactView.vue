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
        <div class="contact-grid">
          <ContactInfo />
          <ContactForm />
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.contact-grid {
  display: grid;
  grid-template-columns: 1fr 1.3fr;
  gap: 56px;
  align-items: start;
}

@media (max-width: 880px) {
  .contact-grid { grid-template-columns: 1fr; gap: 32px; }
}
</style>
