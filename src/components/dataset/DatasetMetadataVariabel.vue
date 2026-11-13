<script setup lang="ts">
import type { MetadataVariabelItem } from '@/types';

defineProps<{
  variabel: MetadataVariabelItem[];
}>();
</script>

<template>
  <div class="space-y-6">
    <!-- Header Section B -->
    <div>
      <div class="flex items-center gap-3">
        <div class="w-1.5 h-6 rounded-full bg-[#e84e20]" />
        <h2 class="text-xl font-semibold tracking-[-0.6px] text-[#303841] dark:text-slate-100">Metadata Variabel</h2>
      </div>
      <div class="mt-2 h-0.5 w-full bg-[#e84e20]" />
    </div>

    <!-- Daftar Variabel -->
    <div v-for="(item, index) in variabel" :key="item.id ?? index" class="overflow-hidden rounded-xl border border-[#e5e7eb] bg-white dark:border-[#30363d] dark:bg-[#161b22]">
      <div class="bg-[#4e9090] px-6 py-4 text-base font-bold tracking-[0.4px] text-white flex items-center justify-between">
        <span>Variabel {{ index + 1 }}</span>
      </div>

      <div class="divide-y divide-[#f3f4f6] text-sm dark:divide-[#30363d]">
        <div class="grid grid-cols-1 md:grid-cols-12 px-6 py-3.5">
          <div class="md:col-span-4 text-sm font-semibold text-[#303841] dark:text-slate-300">Nama Variabel</div>
          <div class="md:col-span-8 text-sm font-semibold text-[#303841] dark:text-slate-100">{{ item.namaVariabel }}</div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 px-6 py-3.5">
          <div class="md:col-span-4 text-sm font-semibold text-[#303841] dark:text-slate-300">Alias / Kode</div>
          <div class="md:col-span-8 text-sm text-[#4b5563] dark:text-slate-300">{{ item.aliasKode }}</div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 px-6 py-3.5">
          <div class="md:col-span-4 text-sm font-semibold text-[#303841] dark:text-slate-300">Definisi</div>
          <div class="md:col-span-8 text-sm leading-relaxed text-[#4b5563] dark:text-slate-300">{{ item.definisi }}</div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 px-6 py-3.5">
          <div class="md:col-span-4 text-sm font-semibold text-[#303841] dark:text-slate-300">Konsep</div>
          <div class="md:col-span-8 text-sm text-[#4b5563] dark:text-slate-300">{{ item.konsep }}</div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 px-6 py-3.5">
          <div class="md:col-span-4 text-sm font-semibold text-[#303841] dark:text-slate-300">Referensi</div>
          <div class="md:col-span-8 text-sm text-[#4b5563] dark:text-slate-300">{{ item.referensi }}</div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 px-6 py-3.5">
          <div class="md:col-span-4 text-sm font-semibold text-[#303841] dark:text-slate-300">Periode</div>
          <div class="md:col-span-8 text-sm text-[#4b5563] dark:text-slate-300">{{ item.periode }}</div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 px-6 py-3.5">
          <div class="md:col-span-4 text-sm font-semibold text-[#303841] dark:text-slate-300">Ukuran</div>
          <div class="md:col-span-8 text-sm text-[#4b5563] dark:text-slate-300">{{ item.ukuran }}</div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 px-6 py-3.5">
          <div class="md:col-span-4 text-sm font-semibold text-[#303841] dark:text-slate-300">Satuan</div>
          <div class="md:col-span-8 text-sm text-[#4b5563] dark:text-slate-300">{{ item.satuan }}</div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 px-6 py-3.5">
          <div class="md:col-span-4 text-sm font-semibold text-[#303841] dark:text-slate-300">Tipe Data</div>
          <div class="md:col-span-8 text-sm text-[#4b5563] dark:text-slate-300">{{ item.tipeData }}</div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 px-6 py-3.5">
          <div class="md:col-span-4 text-sm font-semibold text-[#303841] dark:text-slate-300">Klasifikasi isian</div>
          <div class="md:col-span-8 text-sm text-[#4b5563] dark:text-slate-300">{{ item.klasifikasiIsian }}</div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 px-6 py-3.5">
          <div class="md:col-span-4 text-sm font-semibold text-[#303841] dark:text-slate-300">Pertanyaan</div>
          <div class="md:col-span-8 text-sm text-[#4b5563] dark:text-slate-300">{{ item.pertanyaan }}</div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 px-6 py-3.5">
          <div class="md:col-span-4 text-sm font-semibold text-[#303841] dark:text-slate-300">Aturan Validasi</div>
          <div class="md:col-span-8 text-sm text-[#4b5563] dark:text-slate-300">{{ item.aturanValidasi }}</div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 px-6 py-3.5">
          <div class="md:col-span-4 text-sm font-semibold text-[#303841] dark:text-slate-300">Akses Umum</div>
          <div class="md:col-span-8 text-sm text-[#4b5563] dark:text-slate-300">{{ item.aksesUmum }}</div>
        </div>
      </div>
    </div>
  </div>
</template>
