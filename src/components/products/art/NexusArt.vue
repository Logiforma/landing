<template>
  <svg class="nexus-art" viewBox="0 0 320 240" fill="none">
    <!-- concentric rings -->
    <g stroke="currentColor" fill="none" opacity="0.35">
      <ellipse cx="160" cy="120" rx="120" ry="34" stroke-width="2" />
      <ellipse cx="160" cy="120" rx="92" ry="22" stroke-width="2" />
      <ellipse cx="160" cy="120" rx="62" ry="14" stroke-width="2" />
    </g>
    <!-- core stack -->
    <g>
      <ellipse cx="160" cy="92" rx="48" ry="14" class="lf-art-paper" stroke="currentColor" stroke-width="2" />
      <rect x="112" y="92" width="96" height="20" class="lf-art-paper" stroke="currentColor" stroke-width="2" />
      <ellipse cx="160" cy="112" rx="48" ry="14" class="lf-art-paper" stroke="currentColor" stroke-width="2" />

      <ellipse cx="160" cy="120" rx="48" ry="14" class="lf-art-paper" stroke="currentColor" stroke-width="2" />
      <rect x="112" y="120" width="96" height="20" class="lf-art-paper" stroke="currentColor" stroke-width="2" />
      <ellipse cx="160" cy="140" rx="48" ry="14" class="lf-art-paper" stroke="currentColor" stroke-width="2" />

      <ellipse cx="160" cy="148" rx="48" ry="14" fill="currentColor" />
    </g>
    <!-- floating dots -->
    <g fill="currentColor">
      <circle cx="50" cy="60" r="4" />
      <circle cx="280" cy="80" r="4" />
      <circle cx="40" cy="180" r="4" />
      <circle cx="290" cy="170" r="4" />
      <circle cx="100" cy="40" r="3" opacity="0.6" />
      <circle cx="240" cy="200" r="3" opacity="0.6" />
    </g>
  </svg>
</template>

<style scoped>
.lf-art-paper {
  fill: var(--surface);
}
</style>
