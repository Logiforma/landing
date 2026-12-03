<script setup lang="ts">
/** A section's eyebrow, display heading and lede, centred above the section by default. */
withDefaults(
  defineProps<{ eyebrow?: string; title?: string; lede?: string; align?: 'center' | 'start' }>(),
  {
    align: 'center',
  },
)
</script>

<template>
  <header class="lf-head" :class="`lf-head--${align}`">
    <p v-if="eyebrow" class="eyebrow">{{ eyebrow }}</p>
    <h2 class="display-2 lf-head__title">
      <slot name="title">{{ title }}</slot>
    </h2>
    <p v-if="lede || $slots.default" class="subhead lf-head__lede">
      <slot>{{ lede }}</slot>
    </p>
  </header>
</template>

<style scoped>
.lf-head__title {
  margin-top: var(--sp-12);
}

.lf-head__lede {
  margin-top: var(--sp-12);
}

.lf-head--center {
  max-width: 720px;
  margin: 0 auto var(--sp-40);
  text-align: center;
}

.lf-head--center .lf-head__lede {
  margin-inline: auto;
}

.lf-head--start {
  margin-bottom: var(--sp-20);
}
</style>
