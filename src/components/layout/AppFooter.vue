<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<template>
  <footer :style="{ backgroundColor: 'var(--footer-bg)', color: 'var(--footer-text)' }">
    <div class="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8 py-12">
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <!-- About -->
        <div class="sm:col-span-2 lg:col-span-1">
          <div class="flex items-center gap-2 mb-4">
            <span class="font-bold text-2xl text-white">PortalData</span>
          </div>
          <p class="text-sm leading-relaxed" style="color: var(--footer-text);">
            Portal data publik Kabupaten Malang untuk mendukung transparansi, perencanaan, penelitian, dan pengambilan keputusan berbasis data.
          </p>
        </div>

        <!-- Navigation -->
        <div>
          <h3 class="font-semibold text-white mb-4 text-sm uppercase tracking-wider">
            Navigasi
          </h3>

          <ul class="space-y-2.5" style="color: var(--footer-text);">
            <li>
              <RouterLink
                to="/"
                class="text-sm transition-colors hover:text-primary-500"
              >
                Beranda
              </RouterLink>
            </li>

            <li>
              <RouterLink
                to="/dataset"
                class="text-sm transition-colors hover:text-primary-500"
              >
                Dataset
              </RouterLink>
            </li>

            <li>
              <RouterLink
                to="/dashboard"
                class="text-sm transition-colors hover:text-primary-500"
              >
                Dashboard
              </RouterLink>
            </li>
          </ul>
        </div>

        <!-- Info -->
        <div>
          <h3 class="font-semibold text-white mb-4 text-sm uppercase tracking-wider">
            Informasi
          </h3>

          <ul class="space-y-2.5" style="color: var(--footer-text);">
            <li>
              <RouterLink
                to="/tentang"
                class="text-sm transition-colors hover:text-primary-500"
              >
                Tentang PortalData
              </RouterLink>
            </li>

            <li>
              <RouterLink
                to="/kebijakan-privasi"
                class="text-sm transition-colors hover:text-primary-500"
              >
                Kebijakan Privasi
              </RouterLink>
            </li>
          </ul>
        </div>

        <!-- Contact -->
        <div>
          <h3 class="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Kontak</h3>
          <ul class="space-y-2.5 text-sm" style="color: var(--footer-text);">
            <li class="flex items-start gap-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="w-4 h-4 mt-0.5 shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                stroke-width="2"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>

              <a
                href="https://maps.app.goo.gl/v4TETxP3oUJMmCo6A"
                target="_blank"
                rel="noopener noreferrer"
                class="transition-colors hover:text-primary-500"
              >
                Jl. Agus Salim, Kiduldalem, Kec. Klojen, Kota Malang, Jawa Timur 65143
              </a>
            </li>
            <li class="flex items-start gap-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="w-4 h-4 mt-0.5 shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                stroke-width="2"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>

              <a
                href="https://kominfo.malangkab.go.id"
                target="_blank"
                rel="noopener noreferrer"
                class="transition-colors hover:text-primary-500"
              >
                kominfo.malangkab.go.id
              </a>
            </li>
          </ul>
        </div>
      </div>

      <!-- Bottom -->
      <div class="mt-10 pt-6" style="border-top: 1px solid rgba(255,255,255,0.1);">
        <p class="text-xs text-center" style="color: var(--footer-text);">
          &copy; 2026 PortalData - Tim Magang Diskominfo Kabupaten Malang (Prototype)
        </p>
      </div>
    </div>
  </footer>
</template>
