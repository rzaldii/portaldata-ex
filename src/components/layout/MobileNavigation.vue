<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { RouterLink, useRoute } from 'vue-router'

const route = useRoute()
const isScrolled = ref(false)
const isMobileOpen = ref(false)

const navLinks = [
  { name: 'Beranda', to: '/' },
  { name: 'Dataset', to: '/dataset' },
  { name: 'Visualisasi Dashboard', to: '/dashboard' },
]

function handleScroll() {
  isScrolled.value = window.scrollY > 10
}

function closeMobile() {
  isMobileOpen.value = false
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})

function isActive(to: string): boolean {
  if (to === '/') return route.path === '/'
  return route.path.startsWith(to)
}
</script>

<template>
  <!-- Mobile menu drawer/panel -->
  <transition
    enter-active-class="transition duration-200 ease-out"
    enter-from-class="opacity-0 -translate-y-2"
    enter-to-class="opacity-100 translate-y-0"
    leave-active-class="transition duration-150 ease-in"
    leave-from-class="opacity-100 translate-y-0"
    leave-to-class="opacity-0 -translate-y-2"
  >
    <div
      v-if="isMobileOpen"
      class="md:hidden pb-4 pt-2 space-y-1"
    >
      <RouterLink
        v-for="link in navLinks"
        :key="link.to"
        :to="link.to"
        class="block px-4 py-3 text-sm font-medium rounded-lg transition-colors"
        :class="isActive(link.to)
          ? 'text-primary-700 bg-primary-50 dark:bg-primary-950/40'
          : 'hover:bg-[var(--bg-surface)]'"
        :style="{ color: isActive(link.to) ? undefined : 'var(--text-secondary)' }"
        @click="closeMobile"
      >
        {{ link.name }}
      </RouterLink>
    </div>
  </transition>
</template>
