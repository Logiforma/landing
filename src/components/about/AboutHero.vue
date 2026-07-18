<template>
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
</style>
