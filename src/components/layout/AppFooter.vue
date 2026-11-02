<script setup lang="ts">
import { RouterLink } from 'vue-router'

defineProps<{
  isAdminRoute?: boolean
}>()

const navLinks = [
  { name: 'Beranda', to: '/' },
  { name: 'Dataset', to: '/dataset' },
  { name: 'Dashboard', to: '/dashboard' },
  { name: 'Infografis', to: '/infografis' },
  { name: 'Grafik', to: '/grafik' },
  { name: 'Publikasi', to: '/publikasi' },
  { name: 'Jadwal Kegiatan', to: '/jadwal-kegiatan' },
]
</script>

<template>
  <footer
    class="border-t"
    :class="isAdminRoute
      ? 'border-slate-200 bg-[#1a1a2e] text-[#e9ecef] dark:border-slate-800'
      : 'border-[#e8e7e4] bg-white text-[#6b6b65]'"
  >
    <div
      class="mx-auto"
      :class="isAdminRoute ? 'max-w-[1400px] px-4 py-12 sm:px-6 lg:px-12' : 'max-w-[1280px] px-4 py-7 sm:px-6 lg:px-6'"
    >
      <div
        class="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4"
        :class="isAdminRoute ? '' : 'lg:gap-8'"
      >
        <div :class="isAdminRoute ? 'sm:col-span-2 lg:col-span-1' : ''">
          <div v-if="isAdminRoute" class="mb-4 flex items-center gap-4">
            <img src="/images/logo/kabupaten-malang.png" alt="" class="h-12 w-auto">
            <img src="/images/logo/kamasuta.png" alt="" class="h-12 w-auto">
            <img src="/images/logo/satu-data-indonesia.png" alt="" class="h-12 w-auto">
          </div>
          <div class="mb-3 flex flex-col">
            <span
              class="font-bold"
              :class="isAdminRoute ? 'text-2xl text-white' : 'text-xs text-[#2d3340]'"
            >
              {{ isAdminRoute ? 'PortalData' : 'PORTAL DATA' }}
            </span>
            <span v-if="isAdminRoute" class="text-sm font-bold text-white">Kab. Malang</span>
          </div>
          <p
            class="leading-[19.5px]"
            :class="isAdminRoute ? 'text-sm' : 'max-w-[284px] text-xs'"
          >
            Portal data publik Kabupaten Malang untuk mendukung transparansi, perencanaan, penelitian, dan pengambilan keputusan berbasis data.
          </p>
        </div>

        <div>
          <h2 class="mb-3 text-xs font-bold tracking-[0.6px] text-[#2d3340] uppercase" :class="isAdminRoute ? 'text-white' : ''">
            Navigasi
          </h2>
          <ul class="space-y-2">
            <li v-for="(link, index) in (isAdminRoute ? navLinks : navLinks.slice(0, 3))" :key="link.to">
              <RouterLink
                :to="link.to"
                class="text-xs transition-colors hover:text-[#4e9090]"
                :class="!isAdminRoute && index === 0 ? 'font-bold text-[#2d3340]' : ''"
              >
                {{ link.name }}
              </RouterLink>
            </li>
          </ul>
        </div>

        <div v-if="!isAdminRoute">
          <h2 class="mb-3 text-xs font-bold tracking-[0.6px] text-[#2d3340] uppercase">Informasi</h2>
          <ul class="space-y-2 text-xs">
            <li>
              <RouterLink to="/tentang" class="transition-colors hover:text-[#4e9090]">Tentang PortalData</RouterLink>
            </li>
            <li>
              <RouterLink to="/kebijakan-privasi" class="transition-colors hover:text-[#4e9090]">Kebijakan Privasi</RouterLink>
            </li>
          </ul>
        </div>

        <div>
          <h2 class="mb-3 text-xs font-bold tracking-[0.6px] text-[#2d3340] uppercase" :class="isAdminRoute ? 'text-white' : ''">
            Kontak
          </h2>
          <ul class="space-y-2 text-xs">
            <li class="flex items-start">
              <svg xmlns="http://www.w3.org/2000/svg" class="mr-2 mt-0.5 h-4 w-4 shrink-0 text-[#4e9090]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" d="M17.657 16.657 13.414 20.9a1.998 1.998 0 0 1-2.827 0l-4.244-4.243a8 8 0 1 1 11.314 0Z" />
                <path stroke-linecap="round" stroke-linejoin="round" d="M15 11a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
              </svg>
              <a href="https://maps.app.goo.gl/v4TETxP3oUJMmCo6A" target="_blank" rel="noopener noreferrer" class="transition-colors hover:text-[#4e9090]">
                Jl. Agus Salim, Kiduldalem, Kec. Klojen, Kota Malang, Jawa Timur 65143
              </a>
            </li>
            <li class="flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" class="mr-2 h-4 w-4 shrink-0 text-[#4e9090]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" d="m3 8 7.89 5.26a2 2 0 0 0 2.22 0L21 8M5 19h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2Z" />
              </svg>
              <a href="https://kominfo.malangkab.go.id" target="_blank" rel="noopener noreferrer" class="transition-colors hover:text-[#4e9090]">
                kominfo.malangkab.go.id
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div
        class="mt-7 border-t pt-5 text-center text-[11px]"
        :class="isAdminRoute ? 'border-white/10 text-[#e9ecef]' : 'border-[#e8e7e4] text-[#6b6b65]'"
      >
        &copy; 2026 PortalData - Tim Magang Diskominfo Kabupaten Malang<span v-if="!isAdminRoute"> (Wireframe Prototype)</span>
      </div>
    </div>
  </footer>
</template>
