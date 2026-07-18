<script setup lang="ts">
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
  <section class="section faq">
    <div class="container">
      <header class="section-header fade-in">
        <span class="section-label">FAQ</span>
        <h2 class="section-title">Common questions.</h2>
      </header>
      <div class="faq-list">
        <details
          v-for="(item, i) in faqs"
          :key="i"
          class="faq-item fade-in"
          :style="{ transitionDelay: `${i * 0.04}s` }"
        >
          <summary>
            <span>{{ item.q }}</span>
            <span class="faq-icon" aria-hidden="true">+</span>
          </summary>
          <p>{{ item.a }}</p>
        </details>
      </div>
    </div>
  </section>
</template>

<style scoped>
.section-header {
  text-align: center;
  max-width: 720px;
  margin: 0 auto 36px;
}

.faq-list { max-width: 720px; margin: 0 auto; }
.faq-item {
  background: var(--color-white);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  margin-bottom: 12px;
  transition: border-color var(--transition);
}
.faq-item:hover { border-color: var(--color-border-strong); }
.faq-item summary {
  list-style: none;
  cursor: pointer;
  padding: 18px 22px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  font-weight: 600;
  font-size: 0.9375rem;
  color: var(--color-text);
}
.faq-item summary::-webkit-details-marker { display: none; }
.faq-icon {
  font-size: 1.25rem;
  color: var(--color-text-muted);
  transition: transform var(--transition);
}
.faq-item[open] .faq-icon { transform: rotate(45deg); color: var(--color-accent); }
.faq-item p {
  padding: 0 22px 18px;
  font-size: 0.9375rem;
  color: var(--color-text-muted);
  line-height: 1.65;
}
</style>
