<template>
  <svg class="workforce-art" viewBox="0 0 320 240" fill="none">
    <!-- avatars -->
    <g>
      <circle cx="80" cy="100" r="26" class="lf-art-paper" />
      <circle cx="80" cy="92" r="10" fill="currentColor" opacity="0.85" />
      <path d="M58 116 Q80 100 102 116 L102 130 L58 130 Z" fill="currentColor" opacity="0.85" />

      <circle cx="160" cy="80" r="32" class="lf-art-paper" stroke="currentColor" stroke-width="2.5" />
      <circle cx="160" cy="70" r="12" fill="currentColor" />
      <path d="M133 100 Q160 80 187 100 L187 116 L133 116 Z" fill="currentColor" />

      <circle cx="240" cy="100" r="26" class="lf-art-paper" />
      <circle cx="240" cy="92" r="10" fill="currentColor" opacity="0.85" />
      <path d="M218 116 Q240 100 262 116 L262 130 L218 130 Z" fill="currentColor" opacity="0.85" />
    </g>
    <!-- pulse line / chart -->
    <path d="M30 180 L70 180 L90 160 L110 195 L140 170 L170 200 L200 165 L230 185 L260 170 L290 180"
          stroke="currentColor" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round" />
    <!-- pills -->
    <rect x="40" y="200" width="60" height="14" rx="7" class="lf-art-paper" stroke="currentColor" stroke-width="1.5" />
    <rect x="110" y="200" width="50" height="14" rx="7" fill="currentColor" />
    <rect x="170" y="200" width="68" height="14" rx="7" class="lf-art-paper" stroke="currentColor" stroke-width="1.5" />
    <rect x="248" y="200" width="44" height="14" rx="7" class="lf-art-paper" stroke="currentColor" stroke-width="1.5" />
  </svg>
</template>

<style scoped>
.lf-art-paper {
  fill: var(--surface);
}
</style>
