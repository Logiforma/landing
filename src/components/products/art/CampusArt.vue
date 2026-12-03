<template>
  <svg class="campus-art" viewBox="0 0 320 240" fill="none">
    <!-- buildings -->
    <rect x="40" y="120" width="64" height="80" rx="6" class="lf-art-paper" fill-opacity="0.85" />
    <rect x="116" y="80" width="80" height="120" rx="6" class="lf-art-paper" />
    <rect x="208" y="110" width="64" height="90" rx="6" class="lf-art-paper" fill-opacity="0.9" />
    <!-- roof tower -->
    <polygon points="116,80 156,52 196,80" class="lf-art-paper" />
    <rect x="148" y="44" width="16" height="14" class="lf-art-paper" />
    <circle cx="156" cy="42" r="3" fill="currentColor" />
    <!-- windows -->
    <g fill="currentColor" opacity="0.7">
      <rect x="56" y="138" width="12" height="14" rx="2" />
      <rect x="76" y="138" width="12" height="14" rx="2" />
      <rect x="56" y="160" width="12" height="14" rx="2" />
      <rect x="76" y="160" width="12" height="14" rx="2" />
      <rect x="132" y="100" width="14" height="16" rx="2" />
      <rect x="156" y="100" width="14" height="16" rx="2" />
      <rect x="180" y="100" width="14" height="16" rx="2" />
      <rect x="132" y="128" width="14" height="16" rx="2" />
      <rect x="156" y="128" width="14" height="16" rx="2" />
      <rect x="180" y="128" width="14" height="16" rx="2" />
      <rect x="132" y="156" width="14" height="16" rx="2" />
      <rect x="156" y="156" width="14" height="16" rx="2" />
      <rect x="180" y="156" width="14" height="16" rx="2" />
      <rect x="222" y="128" width="14" height="14" rx="2" />
      <rect x="244" y="128" width="14" height="14" rx="2" />
      <rect x="222" y="150" width="14" height="14" rx="2" />
      <rect x="244" y="150" width="14" height="14" rx="2" />
    </g>
    <!-- ground -->
    <rect x="0" y="200" width="320" height="40" class="lf-art-paper" fill-opacity="0.6" />
  </svg>
</template>

<style scoped>
.lf-art-paper {
  fill: var(--surface);
}
</style>
