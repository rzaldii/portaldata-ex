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

    <h1 class="font-display text-[32px] md:text-[40px] leading-[1.2] tracking-[-0.8px] text-[#2d3340] mb-6">Kebijakan Privasi</h1>

    <div class="space-y-5 text-[15px] leading-relaxed text-[#6b6b65]">
      <p class="font-semibold text-[#2d3340]">
        Kebijakan privasi ini menjelaskan bagaimana PortalData mengumpulkan, menggunakan, dan melindungi informasi pengguna saat mengakses portal data publik Kabupaten Malang.
      </p>

      <h2 class="text-lg font-bold mt-8 mb-3 text-[#2d3340]">Informasi yang Dikumpulkan</h2>
      <p>
        PortalData tidak mengumpulkan data pribadi pengguna. Portal ini tidak memerlukan registrasi atau login untuk mengakses data yang tersedia.
      </p>

      <h2 class="text-lg font-bold mt-8 mb-3 text-[#2d3340]">Penggunaan Data</h2>
      <p>
        Seluruh dataset yang tersedia di portal ini bersifat terbuka dan dapat digunakan untuk keperluan penelitian, perencanaan, dan pengambilan keputusan. Pengguna diharapkan mencantumkan sumber data saat menggunakan data untuk publikasi.
      </p>

      <h2 class="text-lg font-bold mt-8 mb-3 text-[#2d3340]">Penyimpanan Lokal</h2>
      <p>
        Portal ini menggunakan <code class="rounded border border-[#e8e7e4] bg-white px-1.5 py-0.5 text-xs text-[#2d3340]">localStorage</code> hanya untuk menyimpan preferensi tema (light/dark mode). Tidak ada data pengguna lain yang disimpan di perangkat.
      </p>

      <h2 class="text-lg font-bold mt-8 mb-3 text-[#2d3340]">Kontak</h2>
      <p class="flex flex-col">
        Untuk pertanyaan terkait kebijakan privasi, silakan hubungi melalui email:
        <a href="mailto:info@portaldata.malangkab.go.id" class="text-[#e84e20] hover:underline">kominfo.malangkab.go.id</a>.
      </p>

      <div class="mt-8 rounded-xl border border-[#e8e7e4] bg-white p-5 text-sm font-semibold leading-relaxed text-[#2d3340]">
        Dokumen ini merupakan bagian dari prototype dan bukan dokumen resmi.
      </div>
    </div>
  </div>
</template>
