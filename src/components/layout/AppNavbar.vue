<script setup lang="ts">
import {
  computed,
  onMounted,
  onUnmounted,
  ref,
  watch,
} from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import ThemeToggle from '@/components/common/ThemeToggle.vue'

const route = useRoute()

const isMobileOpen = ref(false)
const isServicesOpen = ref(false)

const servicesMenu = ref<HTMLElement | null>(null)

const navLinks = [
  {
    id: 'beranda',
    name: 'Beranda',
    to: '/',
  },
  {
    id: 'dataset',
    name: 'Dataset',
    to: '/dataset',
  },
  {
    id: 'dashboard',
    name: 'Dashboard',
    to: '/dashboard',
  },
  {
    id: 'infografis',
    name: 'Infografis',
    to: '/infografis',
  },
  {
    id: 'grafik',
    name: 'Grafik',
    to: '/grafik',
  },
  {
    id: 'publikasi',
    name: 'Publikasi',
    to: '/publikasi',
  },
  {
    id: 'jadwal',
    name: 'Jadwal Kegiatan',
    href: 'https://kamasuta.malangkab.go.id/jadwal-public',
    isExternal: true,
  },
]

const showThemeToggle = computed(() => route.path !== '/')

function isActive(to?: string): boolean {
  if (!to) return false

  if (to === '/') {
    return route.path === '/'
  }

  return route.path.startsWith(to)
}

function closeMobile() {
  isMobileOpen.value = false
  isServicesOpen.value = false
}

function handleClickOutside(event: MouseEvent) {
  if (
    servicesMenu.value &&
    !servicesMenu.value.contains(event.target as Node)
  ) {
    isServicesOpen.value = false
  }
}

function handleEscape(event: KeyboardEvent) {
  if (event.key === 'Escape') {
    isServicesOpen.value = false
    isMobileOpen.value = false
  }
}

watch(
  () => route.path,
  () => {
    closeMobile()
  },
)

onMounted(() => {
  document.addEventListener('mousedown', handleClickOutside)
  document.addEventListener('keydown', handleEscape)
})

onUnmounted(() => {
  document.removeEventListener('mousedown', handleClickOutside)
  document.removeEventListener('keydown', handleEscape)
})
</script>

<template>
  <header class="fixed left-0 right-0 top-0 z-[1000] bg-primary-700 shadow-sm">
    <nav class="mx-auto max-w-[1400px] md:py-1 px-4 sm:px-6 lg:px-12">
      <div class="flex h-16 items-center justify-between">
        <!-- Logo -->
        <RouterLink to="/" class="flex flex-col font-bold text-white"
          @click="closeMobile">
          <span class="font-bold text-xl md:text-2xl">PortalData</span>
          <span class="text-xs md:text-sm">Kab. Malang</span>
        </RouterLink>

        <!-- Desktop Navigation -->
        <div class="hidden items-center gap-1 lg:flex">
          <template v-for="link in navLinks" :key="link.id">
            <RouterLink v-if="!link.isExternal" :to="link.to!"
              class="relative rounded-lg px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-primary-600">
              {{ link.name }}
              <span v-if="isActive(link.to)" class="absolute bottom-0 left-3 right-3 h-0.5 rounded-full bg-white" />
            </RouterLink>
            <a v-else :href="link.href" target="_blank" rel="noopener"
              class="relative rounded-lg px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-primary-600">
              {{ link.name }}
            </a>
          </template>
        </div>

        <!-- Right -->
        <div class="flex items-center gap-2">
          <!-- Hidden only on homepage -->
          <ThemeToggle v-if="showThemeToggle" />

          <!-- Hamburger -->
          <button type="button"
            class="inline-flex h-10 w-10 items-center justify-center rounded-lg text-white transition-colors hover:bg-primary-600 lg:hidden"
            aria-label="Toggle menu" :aria-expanded="isMobileOpen" @click="isMobileOpen = !isMobileOpen">
            <svg v-if="!isMobileOpen" xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24"
              stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>

            <svg v-else xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24"
              stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>

      <!-- Mobile Menu -->
      <transition enter-active-class="transition duration-200 ease-out" enter-from-class="-translate-y-2 opacity-0"
        enter-to-class="translate-y-0 opacity-100" leave-active-class="transition duration-150 ease-in"
        leave-from-class="translate-y-0 opacity-100" leave-to-class="-translate-y-2 opacity-0">
        <div v-if="isMobileOpen" class="space-y-1 pb-4 pt-2 lg:hidden">
          <template v-for="link in navLinks" :key="link.id">
            <RouterLink v-if="!link.isExternal" :to="link.to!"
              class="block rounded-lg px-4 py-3 text-sm font-medium text-white transition-colors" :class="isActive(link.to)
                ? 'bg-primary-600'
                : 'hover:bg-primary-600'" @click="closeMobile">
              {{ link.name }}
            </RouterLink>
            <a v-else :href="link.href" target="_blank" rel="noopener"
              class="block rounded-lg px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-primary-600" @click="closeMobile">
              {{ link.name }}
            </a>
          </template>
        </div>
      </transition>
    </nav>
  </header>

  <!-- Fixed Navbar Spacer -->
  <div class="h-16" />
</template>