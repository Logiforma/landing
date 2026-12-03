<script setup lang="ts">
/**
 * EcoLink that navigates through vue-router.
 *
 * Workaround: vue-ecosphere 1.1.0 has no router-aware `to` on EcoLink. Remove this file and
 * use `<EcoLink :to>` once a release has https://github.com/bacon-delight/vue-ecosphere/pull/17
 * (the `to` prop) and https://github.com/bacon-delight/vue-ecosphere/pull/19 (`aria-current`
 * on the current route).
 */
import { RouterLink, type RouteLocationRaw } from 'vue-router'
import { EcoLink } from 'vue-ecosphere'

defineProps<{
  to: RouteLocationRaw
  label?: string
  underline?: boolean
  arrow?: boolean
}>()
</script>

<template>
  <RouterLink v-slot="{ href, navigate, isExactActive }" :to="to" custom>
    <EcoLink
      :label="label"
      :underline="underline"
      :arrow="arrow"
      :href="href"
      :aria-current="isExactActive ? 'page' : undefined"
      @click="navigate"
    >
      <slot />
    </EcoLink>
  </RouterLink>
</template>
