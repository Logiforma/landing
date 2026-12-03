<script setup lang="ts">
import { EcoCard, EcoKeyValue } from 'vue-ecosphere'

const facts = [
  { term: 'Response time', value: 'Within 24 hours' },
  { term: 'Consultation', value: 'Free initial assessment' },
  { term: 'Compliance', value: 'GDPR & DPDP aligned' },
]
</script>

<template>
  <aside class="lf-contact-info fade-in">
    <EcoCard>
      <h3 class="display-3">Start a conversation</h3>
      <p class="body-sm lf-contact-info__text">
        Tell us about your business and we&rsquo;ll show you how Logiforma can help you streamline
        operations, reduce cost and scale with confidence.
      </p>
    </EcoCard>
    <EcoCard>
      <EcoKeyValue :items="facts" />
    </EcoCard>
  </aside>
</template>

<style scoped>
.lf-contact-info {
  display: flex;
  flex-direction: column;
  gap: var(--gap-card);
}

.lf-contact-info__text {
  margin-top: var(--sp-8);
}
</style>
