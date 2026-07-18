<script setup lang="ts">
import { products } from '@/data/products'
import { useScrollReveal } from '@/composables/useScrollReveal'
import HomeHero from '@/components/home/HomeHero.vue'
import HomeStats from '@/components/home/HomeStats.vue'
import HomeProducts from '@/components/home/HomeProducts.vue'
import HomePillars from '@/components/home/HomePillars.vue'
import HomeCta from '@/components/home/HomeCta.vue'

useScrollReveal()
</script>

<template>
  <div class="home-page">
    <HomeHero :products="products" />
    <HomeStats />
    <HomeProducts :products="products" />
    <HomePillars />
    <HomeCta />
  </div>
</template>
