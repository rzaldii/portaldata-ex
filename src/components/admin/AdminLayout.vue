<script setup lang="ts">
import { RouterLink, useRouter, useRoute } from 'vue-router';
import { useAuth } from '@/composables/useAuth';

const router = useRouter();
const route = useRoute();
const { user, logout } = useAuth();

async function handleLogout() {
  await logout();
  await router.push('/admin/login');
}
</script>

<template>
  <div class="min-h-screen bg-[#f2f1ef] flex flex-col">
    <!-- Header -->
    <header class="sticky top-0 z-[60] bg-white border-b border-[#e8e7e4] px-4 py-2">
      <div class="flex items-center justify-between gap-4">
        <RouterLink to="/" class="flex items-center gap-2 px-2 shrink-0">
          <img src="/images/logo/kabupaten-malang.png" alt="" class="size-[44px] object-contain" />
          <div class="border-l border-[#e8e7e4] pl-1.5 pt-1.5">
            <p class="font-display text-[13px] leading-[15.6px] text-[#2d3340] whitespace-nowrap">PORTALDATA</p>
            <p class="text-[10px] font-semibold uppercase tracking-[0.6px] leading-[15px] text-[#4e9090] whitespace-nowrap">Kabupaten Malang</p>
          </div>
        </RouterLink>
        <div class="flex items-center gap-2 pl-2">
          <div class="text-right hidden sm:block">
            <p class="text-xs font-semibold tracking-[0.3px] leading-4 text-[#091426] whitespace-nowrap">{{ user?.email ?? 'Administrator Diskominfo' }}</p>
            <p class="text-xs leading-4 text-[#4e9090]">Master Admin</p>
          </div>
          <div class="size-8 rounded-full bg-[#4e9090] flex items-center justify-center shrink-0">
            <svg class="size-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
            </svg>
          </div>
          <button
            type="button"
            @click="handleLogout"
            class="lg:hidden ml-1 flex items-center gap-1.5 border border-[#c5c6cd] rounded px-3 py-1.5 text-xs font-medium text-[#45474c] hover:bg-[#f2f1ef] transition-colors"
          >
            Logout
          </button>
        </div>
      </div>
    </header>

    <div class="flex flex-1 min-h-0 lg:pl-[288px]">
      <!-- Sidebar -->
      <aside class="fixed top-[60px] left-0 bottom-0 w-[288px] shrink-0 bg-white border-r border-[#c5c6cd] flex-col overflow-y-auto z-[40] hidden lg:flex">
        <div class="p-4">
          <p class="px-2 text-xs font-semibold uppercase tracking-[0.6px] leading-4 text-[#75777d]">Menu Utama</p>
          <nav class="mt-2 flex flex-col gap-2">
            <RouterLink
              to="/admin/infografis"
              :class="[
                'flex items-center gap-2 rounded px-[17px] py-[9px] text-sm font-medium leading-5 transition-colors',
                route.path === '/admin/infografis'
                  ? 'border-2 border-[#e84e20] text-[#e84e20] '
                  : 'border-[#e8e7e4] text-[#75777d] hover:border-[#e84e20] hover:text-[#e84e20]',
              ]"
            >
              <svg class="w-[13.333px] h-[13.333px] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
              </svg>
              Infografis
            </RouterLink>
            <RouterLink
              to="/admin/dashboards"
              :class="[
                'flex items-center gap-2 rounded px-[17px] py-[9px] text-sm font-medium leading-5 transition-colors',
                route.path === '/admin/dashboards'
                  ? 'border-2 border-[#e84e20] text-[#e84e20]'
                  : 'border-[#e8e7e4] text-[#75777d] hover:border-[#e84e20] hover:text-[#e84e20]',
              ]"
            >
              <svg class="w-[13.333px] h-[13.333px] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M3 3v18h18V3H3zm4 4a1 1 0 00-1 1v4a1 1 0 001 1h4a1 1 0 001 1v4a1 1 0 001 1h4a1 1 0 001 1V7a1 1 0 00-1-1H7a1 1 0 00-1 1V7a1 1 0 001-1zm4 4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1v-4a1 1 0 011-1h4a1 1 0 011 1zM7 7h4v4H7V7z" />
              </svg>
              Dashboard
            </RouterLink>
          </nav>
        </div>
        <div class="flex-1" />
        <div class="border-t border-[#c5c6cd] px-4 pt-[17px] pb-4">
          <RouterLink
            to="/"
            class="mb-3 flex min-h-11 w-full items-center gap-2 rounded px-[17px] py-[9px] text-sm font-medium leading-5 text-[#45474c] hover:bg-[#f2f1ef] transition-colors"
          >
            <svg class="w-[15px] h-[15px] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" d="m3.75 10.5 8.25-7.5 8.25 7.5M5.25 9.75v10.5h5.25v-6h3v6h5.25V9.75" />
            </svg>
            Kembali ke Beranda
          </RouterLink>
          <button
            type="button"
            @click="handleLogout"
            class="flex w-full items-center gap-2 border border-[#c5c6cd] rounded px-[17px] py-[9px] text-sm font-medium leading-5 text-[#45474c] hover:bg-[#f2f1ef] transition-colors"
          >
            <svg class="w-[15px] h-[15px] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15m3 0l3-3m0 0l-3-3m3 3H9" />
            </svg>
            Logout
          </button>
        </div>
      </aside>

      <!-- Main content -->
      <main class="flex-1 min-w-0">
        <div class="max-w-[1280px] mx-auto px-4 sm:px-8 py-8">
          <slot />
        </div>
      </main>
    </div>

    <!-- Footer -->
    <footer class="bg-white border-t border-[#e8e7e4]">
      <div class="max-w-[1280px] mx-auto px-4 py-12 flex flex-wrap items-center justify-between gap-6">
        <div class="h-4 w-20"></div>
        <p class="text-xl font-bold leading-7 text-[#111827]">PortalData</p>
        <nav class="flex gap-6">
          <RouterLink to="/tentang" class="text-xs font-medium leading-[14px] text-[#4b5563] underline">Tentang Kami</RouterLink>
          <RouterLink to="/kebijakan-privasi" class="text-xs font-medium leading-[14px] text-[#4b5563] underline">Kebijakan Privasi</RouterLink>
          <a href="https://kominfo.malangkab.go.id" target="_blank" rel="noopener noreferrer" class="text-xs font-medium leading-[14px] text-[#4b5563] underline">Kontak</a>
          <span class="text-xs font-medium leading-[14px] text-[#4b5563] underline cursor-pointer">Bantuan</span>
        </nav>
        <p class="text-sm leading-5 text-[#4b5563]">&copy; 2024 PortalData Kabupaten Malang. Hak Cipta Dilindungi.</p>
      </div>
    </footer>
  </div>
</template>
