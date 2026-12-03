<script setup lang="ts">
import { EcoCard, EcoDisclosure, EcoDisclosureGroup } from 'vue-ecosphere'
import SectionHeader from '@/components/shared/SectionHeader.vue'

const faqs = [
  {
    q: 'How is each product priced?',
    a: 'Each product has its own pricing model — Campus by campus and user count, ChannelPilot per organization, Workforce per employee and Nexus per environment. Visit any product page for full details and a billing-cycle toggle.',
  },
  {
    q: 'Can we mix and match products?',
    a: 'Yes. You can start with one product and add more later. Bundle discounts are available when you adopt two or more — talk to us for a tailored quote.',
  },
  {
    q: 'What does AI Pro include?',
    a: 'Every product has an AI Pro plan with use-case-specific AI: Campus adds AI report cards, LMS tutoring and at-risk alerts; ChannelPilot adds AI demand sensing and allocation; Workforce adds AI screening, performance insights and attrition prediction; Nexus adds anomaly detection and natural-language reporting.',
  },
  {
    q: 'Do you offer monthly billing?',
    a: 'Yes — every plan supports monthly, quarterly and annual billing. Annual offers the best value; monthly and quarterly are available for shorter commitments.',
  },
  {
    q: 'Is there a free trial or pilot?',
    a: 'Absolutely. We can scope a focused pilot to demonstrate value within a specific workflow before committing to a full deployment.',
  },
  {
    q: 'How do you handle data security?',
    a: 'We maintain GDPR and DPDP-aligned infrastructure. Data is encrypted at rest and in transit, with regular security audits and access controls.',
  },
]
</script>

<template>
  <section class="section">
    <div class="container">
      <SectionHeader eyebrow="FAQ" title="Common questions." class="fade-in" />

      <EcoCard class="lf-faq fade-in">
        <EcoDisclosureGroup>
          <EcoDisclosure v-for="item in faqs" :key="item.q" :title="item.q">
            {{ item.a }}
          </EcoDisclosure>
        </EcoDisclosureGroup>
      </EcoCard>
    </div>
  </section>
</template>

<style scoped>
.lf-faq {
  max-width: 720px;
  margin: 0 auto;
}
</style>
