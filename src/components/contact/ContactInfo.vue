<template>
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
</template>

<style scoped>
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
</style>
