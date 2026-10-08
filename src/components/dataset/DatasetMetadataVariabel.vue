<script setup lang="ts">
import type { MetadataVariabelItem } from '@/types';

defineProps<{
  variabel: MetadataVariabelItem[];
}>();
</script>

<template>
  <div class="space-y-6">
    <!-- Header Section B -->
    <div class="flex items-center gap-2 pb-2" :style="{ borderBottom: '2px solid #881337' }">
      <div class="w-2 h-6 rounded bg-primary-700" />
      <h2 class="text-lg font-bold" style="color: var(--text)">
        Metadata Variabel
      </h2>
    </div>

    <!-- Daftar Variabel -->
    <div v-for="(item, index) in variabel" :key="item.id ?? index" class="rounded-xl overflow-hidden shadow-sm"
      :style="{ border: '1px solid var(--border)' }">
      <div class="px-5 py-3 font-semibold text-sm text-white bg-primary-700 flex items-center justify-between">
        <span>Variabel {{ index + 1 }}</span>
      </div>

      <div class="divide-y divide-[var(--border)] text-sm">
        <div class="grid grid-cols-1 md:grid-cols-12 py-3 px-4" :style="{ backgroundColor: 'var(--bg-surface)' }">
          <div class="md:col-span-4 font-medium" :style="{ color: 'var(--text-secondary)' }">Nama Variabel</div>
          <div class="md:col-span-8 font-semibold" :style="{ color: 'var(--text)' }">{{ item.namaVariabel }}</div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 py-3 px-4" :style="{ backgroundColor: 'var(--card-bg)' }">
          <div class="md:col-span-4 font-medium" :style="{ color: 'var(--text-secondary)' }">Alias / Kode</div>
          <div class="md:col-span-8" :style="{ color: 'var(--text)' }">{{ item.aliasKode }}</div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 py-3 px-4" :style="{ backgroundColor: 'var(--bg-surface)' }">
          <div class="md:col-span-4 font-medium" :style="{ color: 'var(--text-secondary)' }">Definisi</div>
          <div class="md:col-span-8 leading-relaxed" :style="{ color: 'var(--text)' }">{{ item.definisi }}</div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 py-3 px-4" :style="{ backgroundColor: 'var(--card-bg)' }">
          <div class="md:col-span-4 font-medium" :style="{ color: 'var(--text-secondary)' }">Konsep</div>
          <div class="md:col-span-8" :style="{ color: 'var(--text)' }">{{ item.konsep }}</div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 py-3 px-4" :style="{ backgroundColor: 'var(--bg-surface)' }">
          <div class="md:col-span-4 font-medium" :style="{ color: 'var(--text-secondary)' }">Referensi</div>
          <div class="md:col-span-8" :style="{ color: 'var(--text)' }">{{ item.referensi }}</div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 py-3 px-4" :style="{ backgroundColor: 'var(--card-bg)' }">
          <div class="md:col-span-4 font-medium" :style="{ color: 'var(--text-secondary)' }">Periode</div>
          <div class="md:col-span-8" :style="{ color: 'var(--text)' }">{{ item.periode }}</div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 py-3 px-4" :style="{ backgroundColor: 'var(--bg-surface)' }">
          <div class="md:col-span-4 font-medium" :style="{ color: 'var(--text-secondary)' }">Ukuran</div>
          <div class="md:col-span-8" :style="{ color: 'var(--text)' }">{{ item.ukuran }}</div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 py-3 px-4" :style="{ backgroundColor: 'var(--card-bg)' }">
          <div class="md:col-span-4 font-medium" :style="{ color: 'var(--text-secondary)' }">Satuan</div>
          <div class="md:col-span-8" :style="{ color: 'var(--text)' }">{{ item.satuan }}</div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 py-3 px-4" :style="{ backgroundColor: 'var(--bg-surface)' }">
          <div class="md:col-span-4 font-medium" :style="{ color: 'var(--text-secondary)' }">Tipe Data</div>
          <div class="md:col-span-8" :style="{ color: 'var(--text)' }">{{ item.tipeData }}</div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 py-3 px-4" :style="{ backgroundColor: 'var(--card-bg)' }">
          <div class="md:col-span-4 font-medium" :style="{ color: 'var(--text-secondary)' }">Klasifikasi isian</div>
          <div class="md:col-span-8" :style="{ color: 'var(--text)' }">{{ item.klasifikasiIsian }}</div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 py-3 px-4" :style="{ backgroundColor: 'var(--bg-surface)' }">
          <div class="md:col-span-4 font-medium" :style="{ color: 'var(--text-secondary)' }">Pertanyaan</div>
          <div class="md:col-span-8" :style="{ color: 'var(--text)' }">{{ item.pertanyaan }}</div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 py-3 px-4" :style="{ backgroundColor: 'var(--card-bg)' }">
          <div class="md:col-span-4 font-medium" :style="{ color: 'var(--text-secondary)' }">Aturan Validasi</div>
          <div class="md:col-span-8" :style="{ color: 'var(--text)' }">{{ item.aturanValidasi }}</div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 py-3 px-4" :style="{ backgroundColor: 'var(--bg-surface)' }">
          <div class="md:col-span-4 font-medium" :style="{ color: 'var(--text-secondary)' }">Akses Umum</div>
          <div class="md:col-span-8" :style="{ color: 'var(--text)' }">{{ item.aksesUmum }}</div>
        </div>
      </div>
    </div>
  </div>
</template>
