<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import ThemeToggle from '@/components/common/ThemeToggle.vue'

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
  <header
    class="fixed top-0 left-0 right-0 z-1000 transition-all duration-300 bg-primary-700" 
  >
    <nav class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="flex h-16 items-center justify-between">
        <!-- Logo -->
        <RouterLink to="/" class="flex items-center gap-2 font-bold text-2xl text-white">
          <span>PortalData</span>
        </RouterLink>

        <!-- Desktop nav -->
        <div class="hidden md:flex items-center gap-1">
          <RouterLink
            v-for="link in navLinks"
            :key="link.to"
            :to="link.to"
            class="px-4 py-2 text-sm font-medium rounded-lg transition-colors relative"
            :class="isActive(link.to)
              ? 'text-white'
              : 'text-white hover:bg-primary-600'"
          >
            {{ link.name }}
            <span
              v-if="isActive(link.to)"
              class="absolute bottom-0 left-4 right-4 h-0.5 bg-white rounded-full"
            />
          </RouterLink>
        </div>

        <!-- Right side -->
        <div class="flex items-center gap-2">
          <ThemeToggle />

          <!-- Hamburger -->
          <button
            class="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg transition-colors hover:bg-primary-600 text-white"
            @click="isMobileOpen = !isMobileOpen"
            aria-label="Toggle menu"
          >
            <svg v-if="!isMobileOpen" xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <svg v-else xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>

      <!-- Mobile menu -->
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
    </nav>
  </header>

  <!-- Spacer for fixed navbar -->
  <div class="h-16" />
</template>
