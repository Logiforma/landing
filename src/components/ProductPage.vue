<script setup lang="ts">
import { computed } from 'vue'
import { products, type ProductDetail } from '@/data/products'
import { useScrollReveal } from '@/composables/useScrollReveal'
import ProductHero from './product/ProductHero.vue'
import ProductMetrics from './product/ProductMetrics.vue'
import ProductFeatures from './product/ProductFeatures.vue'
import ProductUseCases from './product/ProductUseCases.vue'
import PricingSection from './product/PricingSection.vue'
import OtherProducts from './product/OtherProducts.vue'
import ProductCta from './product/ProductCta.vue'

const props = defineProps<{ productId: string }>()

const product = computed<ProductDetail>(() => {
  const found = products.find((p) => p.id === props.productId)
  if (!found) throw new Error(`Unknown product: ${props.productId}`)
  return found
})

const otherProducts = computed(() =>
  products.filter((p) => p.id !== props.productId).slice(0, 3),
)

useScrollReveal()
</script>

<template>
  <article class="product-page">
    <ProductHero :product="product" />
    <ProductMetrics v-if="product.metrics?.length" :metrics="product.metrics" />
    <ProductFeatures :features="product.features" />
    <ProductUseCases v-if="product.useCases?.length" :name="product.name" :use-cases="product.useCases" />
    <PricingSection :product="product" />
    <OtherProducts :products="otherProducts" />
    <ProductCta :name="product.name" />
  </article>
</template>
