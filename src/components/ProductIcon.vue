<script setup lang="ts">
defineProps<{ id: string }>()
</script>

<template>
  <!-- Campus — graduation cap -->
  <svg
    v-if="id === 'campus'"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path d="M22 10 12 5 2 10l10 5 10-5Z" />
    <path d="M6 12v5c0 1 2.7 2.4 6 2.4s6-1.4 6-2.4v-5" />
    <path d="M22 10v4.5" />
  </svg>

  <!-- ChannelPilot — distribution / share nodes -->
  <svg
    v-else-if="id === 'channelpilot'"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <circle cx="18" cy="5" r="2.6" />
    <circle cx="6" cy="12" r="2.6" />
    <circle cx="18" cy="19" r="2.6" />
    <path d="m8.3 13.4 7.4 4.2" />
    <path d="m15.7 6.4-7.4 4.2" />
  </svg>

  <!-- Workforce — people -->
  <svg
    v-else-if="id === 'workforce'"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path d="M16 20v-1.5a3.5 3.5 0 0 0-3.5-3.5h-6A3.5 3.5 0 0 0 3 18.5V20" />
    <circle cx="9.5" cy="8" r="3.5" />
    <path d="M21 20v-1.5a3.5 3.5 0 0 0-2.7-3.4" />
    <path d="M15.5 4.6a3.5 3.5 0 0 1 0 6.8" />
  </svg>

  <!-- Nexus — database / layers -->
  <svg
    v-else-if="id === 'nexus'"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <ellipse cx="12" cy="5" rx="8" ry="3" />
    <path d="M4 5v6c0 1.66 3.58 3 8 3s8-1.34 8-3V5" />
    <path d="M4 11v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6" />
  </svg>

  <!-- Forge — spark / bespoke craft -->
  <svg
    v-else-if="id === 'forge'"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path d="M12 3.5 13.9 9 19.5 10.5 13.9 12 12 17.5 10.1 12 4.5 10.5 10.1 9Z" />
    <path d="M18.5 15.5l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7Z" />
  </svg>
</template>

<style scoped>
svg {
  width: 100%;
  height: 100%;
  display: block;
}
</style>
