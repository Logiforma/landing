<script setup lang="ts">
import { RouterView } from 'vue-router'
import NavBar from '@/components/NavBar.vue'
import FooterSection from '@/components/FooterSection.vue'
</script>

<template>
  <NavBar />
  <main>
    <RouterView v-slot="{ Component }">
      <Transition name="route" mode="out-in">
        <component :is="Component" />
      </Transition>
    </RouterView>
  </main>
  <FooterSection />
</template>

<style scoped>
main {
  min-height: 100vh;
  position: relative;
}

.route-enter-active,
.route-leave-active {
  transition: opacity 0.18s ease;
}
.route-enter-from,
.route-leave-to {
  opacity: 0;
}
</style>
