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
    name: 'Beranda',
    to: '/',
  },
  {
    name: 'Dataset',
    to: '/dataset',
  },
  {
    name: 'Dashboard',
    to: '/dashboard',
  },
  {
    name: 'Infografis',
    to: '/infografis',
  },
]

const serviceLinks = [
  {
    name: 'Permohonan',
    to: '/permohonan',
  },
  {
    name: 'Grafik',
    to: '/grafik',
  },
  {
    name: 'Publikasi',
    to: '/publikasi',
  },
  {
    name: 'Jadwal Kegiatan',
    to: '/jadwal-kegiatan',
  },
]

const showThemeToggle = computed(() => route.path !== '/')

const isServicesActive = computed(() =>
  serviceLinks.some((link) => route.path.startsWith(link.to)),
)

function isActive(to: string): boolean {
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
  <header
    class="fixed left-0 right-0 top-0 z-[1000] bg-primary-700 shadow-sm"
  >
    <nav class="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
      <div class="flex h-16 items-center justify-between">
        <!-- Logo -->
        <RouterLink
          to="/"
          class="flex items-center gap-2 text-xl font-bold text-white md:text-2xl"
          @click="closeMobile"
        >
          <span>PortalData</span>
        </RouterLink>

        <!-- Desktop Navigation -->
        <div class="hidden items-center gap-1 lg:flex">
          <RouterLink
            v-for="link in navLinks"
            :key="link.to"
            :to="link.to"
            class="relative rounded-lg px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-primary-600"
          >
            {{ link.name }}

            <span
              v-if="isActive(link.to)"
              class="absolute bottom-0 left-3 right-3 h-0.5 rounded-full bg-white"
            />
          </RouterLink>

          <!-- Services Dropdown -->
          <div
            ref="servicesMenu"
            class="relative"
          >
            <button
              type="button"
              class="relative flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-primary-600"
              :class="{
                'bg-primary-600': isServicesActive,
              }"
              :aria-expanded="isServicesOpen"
              aria-haspopup="true"
              @click="isServicesOpen = !isServicesOpen"
            >
              Layanan

              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="h-4 w-4 transition-transform duration-200"
                :class="{
                  'rotate-180': isServicesOpen,
                }"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                stroke-width="2"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="m6 9 6 6 6-6"
                />
              </svg>

              <span
                v-if="isServicesActive"
                class="absolute bottom-0 left-3 right-3 h-0.5 rounded-full bg-white"
              />
            </button>

            <transition
              enter-active-class="transition duration-150 ease-out"
              enter-from-class="translate-y-1 opacity-0"
              enter-to-class="translate-y-0 opacity-100"
              leave-active-class="transition duration-100 ease-in"
              leave-from-class="translate-y-0 opacity-100"
              leave-to-class="translate-y-1 opacity-0"
            >
              <div
                v-if="isServicesOpen"
                class="absolute left-0 top-full mt-2 w-56 overflow-hidden rounded-xl border shadow-xl"
                :style="{
                  backgroundColor: 'var(--card-bg)',
                  borderColor: 'var(--border)',
                }"
              >
                <RouterLink
                  v-for="link in serviceLinks"
                  :key="link.to"
                  :to="link.to"
                  class="block px-4 py-3 text-sm font-medium transition-colors hover:bg-surface-100 dark:hover:bg-surface-800"
                  :style="{
                    color: isActive(link.to)
                      ? 'var(--color-primary-700)'
                      : 'var(--text)',
                  }"
                  @click="isServicesOpen = false"
                >
                  {{ link.name }}
                </RouterLink>
              </div>
            </transition>
          </div>
        </div>

        <!-- Right -->
        <div class="flex items-center gap-2">
          <!-- Hidden only on homepage -->
          <ThemeToggle v-if="showThemeToggle" />

          <!-- Hamburger -->
          <button
            type="button"
            class="inline-flex h-10 w-10 items-center justify-center rounded-lg text-white transition-colors hover:bg-primary-600 lg:hidden"
            aria-label="Toggle menu"
            :aria-expanded="isMobileOpen"
            @click="isMobileOpen = !isMobileOpen"
          >
            <svg
              v-if="!isMobileOpen"
              xmlns="http://www.w3.org/2000/svg"
              class="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              stroke-width="2"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>

            <svg
              v-else
              xmlns="http://www.w3.org/2000/svg"
              class="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              stroke-width="2"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M6 18 18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
      </div>

      <!-- Mobile Menu -->
      <transition
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="-translate-y-2 opacity-0"
        enter-to-class="translate-y-0 opacity-100"
        leave-active-class="transition duration-150 ease-in"
        leave-from-class="translate-y-0 opacity-100"
        leave-to-class="-translate-y-2 opacity-0"
      >
        <div
          v-if="isMobileOpen"
          class="space-y-1 pb-4 pt-2 lg:hidden"
        >
          <RouterLink
            v-for="link in navLinks"
            :key="link.to"
            :to="link.to"
            class="block rounded-lg px-4 py-3 text-sm font-medium text-white transition-colors"
            :class="isActive(link.to)
              ? 'bg-primary-600'
              : 'hover:bg-primary-600'"
            @click="closeMobile"
          >
            {{ link.name }}
          </RouterLink>

          <div class="px-4 pb-1 pt-3">
            <p
              class="text-[10px] font-semibold uppercase tracking-widest text-primary-200"
            >
              Layanan
            </p>
          </div>

          <RouterLink
            v-for="link in serviceLinks"
            :key="link.to"
            :to="link.to"
            class="block rounded-lg px-4 py-3 pl-6 text-sm font-medium text-white transition-colors"
            :class="isActive(link.to)
              ? 'bg-primary-600'
              : 'hover:bg-primary-600'"
            @click="closeMobile"
          >
            {{ link.name }}
          </RouterLink>
        </div>
      </transition>
    </nav>
  </header>

  <!-- Fixed Navbar Spacer -->
  <div class="h-16" />
</template>