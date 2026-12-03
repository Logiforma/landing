<script setup lang="ts">
import { EcoIcon } from 'vue-ecosphere'
import { productIcon } from './productIcons'

defineProps<{ id: string }>()
</script>

<template>
  <EcoIcon :name="productIcon(id)" />
</template>
