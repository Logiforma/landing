<template>
  <svg class="channel-art" viewBox="0 0 320 240" fill="none">
    <!-- network nodes -->
    <g stroke="currentColor" stroke-width="2" fill="none" opacity="0.4">
      <line x1="160" y1="120" x2="60" y2="60" />
      <line x1="160" y1="120" x2="260" y2="60" />
      <line x1="160" y1="120" x2="60" y2="180" />
      <line x1="160" y1="120" x2="260" y2="180" />
      <line x1="160" y1="120" x2="40" y2="120" />
      <line x1="160" y1="120" x2="280" y2="120" />
    </g>
    <g class="lf-art-paper" stroke="currentColor" stroke-width="2.5">
      <circle cx="60" cy="60" r="14" />
      <circle cx="260" cy="60" r="14" />
      <circle cx="60" cy="180" r="14" />
      <circle cx="260" cy="180" r="14" />
      <circle cx="40" cy="120" r="12" />
      <circle cx="280" cy="120" r="12" />
    </g>
    <circle cx="160" cy="120" r="28" fill="currentColor" />
    <circle cx="160" cy="120" r="20" class="lf-art-paper" />
    <text x="160" y="126" text-anchor="middle" font-size="14" font-weight="800" fill="currentColor" class="lf-art-label">M3</text>
    <!-- bars -->
    <g fill="currentColor" opacity="0.6">
      <rect x="30" y="210" width="6" height="14" rx="1" />
      <rect x="42" y="200" width="6" height="24" rx="1" />
      <rect x="54" y="206" width="6" height="18" rx="1" />
      <rect x="66" y="195" width="6" height="29" rx="1" />
      <rect x="78" y="208" width="6" height="16" rx="1" />
    </g>
  </svg>
</template>

<style scoped>
.lf-art-paper {
  fill: var(--surface);
}

.lf-art-label {
  font-family: var(--font-ui);
}
</style>
