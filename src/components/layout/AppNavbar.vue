<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import ThemeToggle from '@/components/common/ThemeToggle.vue'

const route = useRoute()
const isMobileOpen = ref(false)

const navLinks = [
  { id: 'beranda', name: 'Beranda', to: '/' },
  { id: 'dataset', name: 'Dataset', to: '/dataset' },
  { id: 'dashboard', name: 'Dashboard', to: '/dashboard' },
  { id: 'infografis', name: 'Infografis', to: '/infografis' },
  { id: 'grafik', name: 'Grafik', to: '/grafik' },
  { id: 'publikasi', name: 'Publikasi', to: '/publikasi' },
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
  return to === '/' ? route.path === '/' : route.path.startsWith(to)
}

function closeMobile() {
  isMobileOpen.value = false
}

watch(() => route.path, closeMobile)
</script>

<template>
  <header class="fixed inset-x-0 top-0 z-[1000] h-[68px] border-b border-[#dce7e3] bg-white">
    <nav class="mx-auto h-full w-full max-w-[1280px] px-4 sm:px-6 xl:px-20">
      <div class="grid h-full grid-cols-[1fr_auto] items-center lg:grid-cols-[190px_1fr_190px]">
        <RouterLink to="/" class="flex w-fit items-center gap-2.5" @click="closeMobile">
          <img src="/images/logo/kabupaten-malang.png" alt="" class="h-11 w-9 object-contain">
          <span class="border-l border-[#e8e7e4] pl-2 space-y-0.5">
            <span class="block font-display text-md leading-4 text-[#2d3340]">PORTALDATA</span>
            <span class="block text-[10px] font-semibold uppercase tracking-[0.6px] text-[#4e9090]">Kabupaten Malang</span>
          </span>
        </RouterLink>

        <div class="hidden items-center justify-center gap-0.5 lg:flex">
          <template v-for="link in navLinks" :key="link.id">
            <RouterLink
              v-if="!link.isExternal"
              :to="link.to!"
              class="relative flex h-[48px] items-center px-3.5 text-sm transition-colors"
              :class="isActive(link.to) ? 'font-semibold text-[#2d3340]' : 'text-[#6b6b65] hover:text-[#2d3340]'"
            >
              {{ link.name }}
              <span v-if="isActive(link.to)" class="absolute inset-x-3.5 bottom-0 h-0.5 rounded-[1px] bg-[#e84e20]" />
            </RouterLink>
            <a
              v-else
              :href="link.href"
              target="_blank"
              rel="noopener noreferrer"
              class="flex h-[48px] items-center px-3.5 text-sm text-[#6b6b65] transition-colors hover:text-[#2d3340]"
            >
              {{ link.name }}
            </a>
          </template>
        </div>

        <div class="flex items-center justify-end gap-2">
          <ThemeToggle v-if="showThemeToggle" />
          <button
            type="button"
            class="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#2d3340] hover:bg-[#f2f1ef] focus-visible:outline-2 focus-visible:outline-[#e84e20] lg:hidden"
            aria-label="Toggle menu"
            :aria-expanded="isMobileOpen"
            @click="isMobileOpen = !isMobileOpen"
          >
            <svg v-if="!isMobileOpen" xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <svg v-else xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>

      <transition enter-active-class="transition duration-200 ease-out" enter-from-class="-translate-y-2 opacity-0" enter-to-class="translate-y-0 opacity-100" leave-active-class="transition duration-150 ease-in" leave-from-class="translate-y-0 opacity-100" leave-to-class="-translate-y-2 opacity-0">
        <div v-if="isMobileOpen" class="space-y-1 border-t border-[#e8e7e4] py-2 lg:hidden">
          <template v-for="link in navLinks" :key="link.id">
            <RouterLink
              v-if="!link.isExternal"
              :to="link.to!"
              class="block rounded-lg px-4 py-3 text-sm font-medium"
              :class="isActive(link.to) ? 'bg-[#f2f1ef] text-[#2d3340]' : 'text-[#6b6b65] hover:bg-[#f2f1ef]'"
              @click="closeMobile"
            >
              {{ link.name }}
            </RouterLink>
            <a
              v-else
              :href="link.href"
              target="_blank"
              rel="noopener noreferrer"
              class="block rounded-lg px-4 py-3 text-sm font-medium text-[#6b6b65] hover:bg-[#f2f1ef]"
              @click="closeMobile"
            >
              {{ link.name }}
            </a>
          </template>
        </div>
      </transition>
    </nav>
  </header>
  <div class="h-[68px]" />
</template>
