<script setup lang="ts">
/**
 * EcoButton that navigates through vue-router.
 *
 * Workaround: vue-ecosphere 1.1.0 has no router-aware `to` on EcoButton. Remove this file and
 * use `<EcoButton :to>` once a release has https://github.com/bacon-delight/vue-ecosphere/pull/17
 * (the `to` prop) and https://github.com/bacon-delight/vue-ecosphere/pull/19 (`aria-current`
 * on the current route, shown on tertiary buttons).
 */
import { RouterLink, type RouteLocationRaw } from 'vue-router'
import { EcoButton, type IconName } from 'vue-ecosphere'

withDefaults(
  defineProps<{
    to: RouteLocationRaw
    variant?: 'primary' | 'secondary' | 'tertiary' | 'danger' | 'onfill' | 'ghostfill'
    size?: 'md' | 'sm'
    wide?: boolean
    icon?: IconName
    iconEnd?: IconName
    label?: string
  }>(),
  { variant: 'secondary', size: 'md' },
)
</script>

<template>
  <RouterLink v-slot="{ href, navigate, isExactActive }" :to="to" custom>
    <EcoButton
      :variant="variant"
      :size="size"
      :wide="wide"
      :icon="icon"
      :icon-end="iconEnd"
      :label="label"
      :href="href"
      :aria-current="isExactActive ? 'page' : undefined"
      @click="navigate"
    >
      <slot />
    </EcoButton>
  </RouterLink>
</template>
