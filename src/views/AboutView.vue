<script setup lang="ts">
import AppBreadcrumb from '@/components/layout/AppBreadcrumb.vue'

const breadcrumbs = [
  { label: 'Beranda', to: '/' },
  { label: 'Tentang PortalData' },
]
</script>

<template>
  <div class="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-8">
    <AppBreadcrumb :items="breadcrumbs" />

    <h1 class="text-2xl md:text-3xl font-bold mb-6" style="color: var(--text);">Tentang PortalData</h1>

    <div class="prose-sm space-y-5 text-sm leading-relaxed" style="color: var(--text-secondary);">
      <p>
        <strong style="color: var(--text);">PortalData</strong> adalah portal data publik Kabupaten Malang yang dirancang untuk menyediakan akses terbuka terhadap berbagai dataset, dashboard visualisasi, dan informasi statistik.
      </p>

      <h2 class="text-lg font-semibold mt-8 mb-3" style="color: var(--text);">Visi</h2>
      <p>
        Mewujudkan pemerintahan yang transparan dan akuntabel melalui keterbukaan data publik yang mudah diakses oleh seluruh lapisan masyarakat.
      </p>

      <h2 class="text-lg font-semibold mt-8 mb-3" style="color: var(--text);">Misi</h2>
      <ul class="list-disc pl-5 space-y-2">
        <li>Menyediakan platform data terbuka yang modern dan mudah digunakan.</li>
        <li>Mendukung pengambilan keputusan berbasis data bagi pemerintah daerah.</li>
        <li>Memfasilitasi kebutuhan data bagi peneliti, mahasiswa, dan pelaku usaha.</li>
        <li>Meningkatkan transparansi dan akuntabilitas pemerintahan daerah.</li>
      </ul>

      <h2 class="text-lg font-semibold mt-8 mb-3" style="color: var(--text);">Fitur Utama</h2>
      <ul class="list-disc pl-5 space-y-2">
        <li><strong style="color: var(--text);">Katalog Dataset</strong> — Pencarian dan filter dataset publik berdasarkan kategori, OPD, dan tahun.</li>
        <li><strong style="color: var(--text);">Detail Dataset</strong> — Tabel interaktif, metadata lengkap, dan grafik visualisasi.</li>
        <li><strong style="color: var(--text);">Dashboard Interaktif</strong> — Kumpulan visualisasi dashboard yang tersedia.</li>
        <li><strong style="color: var(--text);">Unduh Data</strong> — Ekspor data dalam format CSV, Excel, dan PDF.</li>
      </ul>
<!-- 
      <div
        class="mt-8 p-4 rounded-xl text-xs"
        :style="{
          backgroundColor: 'var(--bg-surface)',
          border: '1px solid var(--border)',
          color: 'var(--text-muted)',
        }"
      >
        PortalData saat ini merupakan prototype. Seluruh data yang ditampilkan digunakan untuk keperluan demonstrasi dan bukan data resmi Pemerintah Kabupaten Malang.
      </div> -->
    </div>
  </div>
</template>
