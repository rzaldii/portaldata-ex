<script setup lang="ts">
import AppBreadcrumb from '@/components/layout/AppBreadcrumb.vue'

const breadcrumbs = [
  { label: 'Beranda', to: '/' },
  { label: 'Kebijakan Privasi' },
]
</script>

<template>
  <div class="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-8">
    <AppBreadcrumb :items="breadcrumbs" />

    <h1 class="text-2xl md:text-3xl font-bold mb-6" style="color: var(--text);">Kebijakan Privasi</h1>

    <div class="space-y-5 text-sm leading-relaxed" style="color: var(--text-secondary);">
      <p>
        Kebijakan privasi ini menjelaskan bagaimana PortalData mengumpulkan, menggunakan, dan melindungi informasi pengguna saat mengakses portal data publik Kabupaten Malang.
      </p>

      <h2 class="text-lg font-semibold mt-8 mb-3" style="color: var(--text);">Informasi yang Dikumpulkan</h2>
      <p>
        PortalData tidak mengumpulkan data pribadi pengguna. Portal ini tidak memerlukan registrasi atau login untuk mengakses data yang tersedia.
      </p>

      <h2 class="text-lg font-semibold mt-8 mb-3" style="color: var(--text);">Penggunaan Data</h2>
      <p>
        Seluruh dataset yang tersedia di portal ini bersifat terbuka dan dapat digunakan untuk keperluan penelitian, perencanaan, dan pengambilan keputusan. Pengguna diharapkan mencantumkan sumber data saat menggunakan data untuk publikasi.
      </p>

      <h2 class="text-lg font-semibold mt-8 mb-3" style="color: var(--text);">Penyimpanan Lokal</h2>
      <p>
        Portal ini menggunakan <code class="px-1.5 py-0.5 rounded text-xs" :style="{ backgroundColor: 'var(--bg-surface)', color: 'var(--text)' }">localStorage</code> hanya untuk menyimpan preferensi tema (light/dark mode). Tidak ada data pengguna lain yang disimpan di perangkat.
      </p>

      <h2 class="text-lg font-semibold mt-8 mb-3" style="color: var(--text);">Kontak</h2>
      <p class="flex flex-col">
        Untuk pertanyaan terkait kebijakan privasi, silakan hubungi melalui email:
        <a href="mailto:info@portaldata.malangkab.go.id" class="text-primary-700 hover:underline">kominfo.malangkab.go.id</a>.
      </p>

      <!-- <div
        class="mt-8 p-4 rounded-xl text-xs"
        :style="{
          backgroundColor: 'var(--bg-surface)',
          border: '1px solid var(--border)',
          color: 'var(--text-muted)',
        }"
      >
        Dokumen ini merupakan bagian dari prototype dan bukan dokumen resmi.
      </div> -->
    </div>
  </div>
</template>
