<template>
  <svg class="forge-art" viewBox="0 0 320 240" fill="none">
    <!-- build canvas outline -->
    <rect x="96" y="56" width="128" height="128" rx="16" class="lf-art-paper" fill-opacity="0.9" />
    <rect x="96" y="56" width="128" height="128" rx="16" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="6 7" opacity="0.5" />
    <!-- assembled bespoke blocks -->
    <g fill="currentColor">
      <rect x="112" y="72" width="44" height="30" rx="6" />
      <rect x="164" y="72" width="44" height="30" rx="6" opacity="0.55" />
      <rect x="112" y="110" width="26" height="62" rx="6" opacity="0.7" />
      <rect x="146" y="110" width="62" height="26" rx="6" opacity="0.85" />
      <rect x="146" y="144" width="62" height="28" rx="6" opacity="0.4" />
    </g>
    <!-- incoming modules -->
    <g class="lf-art-paper" stroke="currentColor" stroke-width="2">
      <rect x="34" y="60" width="40" height="40" rx="8" />
      <rect x="246" y="150" width="40" height="40" rx="8" />
      <rect x="250" y="46" width="30" height="30" rx="7" />
      <rect x="40" y="156" width="30" height="30" rx="7" />
    </g>
    <!-- connectors -->
    <g stroke="currentColor" stroke-width="2" opacity="0.4">
      <line x1="74" y1="80" x2="96" y2="88" />
      <line x1="246" y1="170" x2="224" y2="150" />
      <line x1="250" y1="61" x2="224" y2="80" />
      <line x1="70" y1="171" x2="96" y2="152" />
    </g>
    <!-- spark -->
    <g stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
      <line x1="160" y1="24" x2="160" y2="40" />
      <line x1="150" y1="30" x2="170" y2="30" />
    </g>
  </svg>
</template>

<style scoped>
.lf-art-paper {
  fill: var(--surface);
}
</style>
