<template>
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
</template>

<style scoped>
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

@media (max-width: 880px) {
  .two-col { grid-template-columns: 1fr; gap: 40px; }
}
</style>
