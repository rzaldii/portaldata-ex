<script setup lang="ts">
import AppNavbar from '@/components/layout/AppNavbar.vue'
import AppFooter from '@/components/layout/AppFooter.vue'
import { useRoute } from 'vue-router'
import { computed } from 'vue'

const route = useRoute()
// Login page keeps the public navbar/footer, matching the site design
const isAdminRoute = computed(() => route.path.startsWith('/admin') && route.path !== '/admin/login')

</script>

<template>
  <div class="min-h-screen flex flex-col" style="background-color: var(--bg); color: var(--text);">
    <AppNavbar v-if="!isAdminRoute" />
    <main class="flex-1">
      <router-view v-slot="{ Component }">
        <transition name="page" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>

    <!-- Admin pages (except login) render their own header/footer shell -->
    <AppFooter v-if="!isAdminRoute" />
    <!-- <AppFooter /> -->

  </div>
</template>

<style scoped>
.page-enter-active,
.page-leave-active {
  transition: opacity 0.2s ease;
}
.page-enter-from,
.page-leave-to {
  opacity: 0;
}
</style>
