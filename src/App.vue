<script setup lang="ts">
import { RouterView } from 'vue-router'
import { EcoToaster } from 'vue-ecosphere'
import NavBar from '@/components/NavBar.vue'
import FooterSection from '@/components/FooterSection.vue'
</script>

<template>
  <NavBar />
  <main class="lf-main">
    <RouterView v-slot="{ Component }">
      <Transition name="route" mode="out-in">
        <component :is="Component" />
      </Transition>
    </RouterView>
  </main>
  <FooterSection />
  <EcoToaster />
</template>

<style scoped>
.lf-main {
  min-height: 100vh;
  position: relative;
}

.route-enter-active,
.route-leave-active {
  transition: opacity var(--dur-hover) var(--ease-ui);
}
.route-enter-from,
.route-leave-to {
  opacity: 0;
}
</style>
