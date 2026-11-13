<script setup lang="ts">
import type { MetadataIndikatorItem } from '@/types';

defineProps<{
  indikator: MetadataIndikatorItem[];
}>();
</script>

<template>
  <div class="space-y-6">
    <!-- Header Section C -->
    <div>
      <div class="flex items-center gap-3">
        <div class="w-1.5 h-6 rounded-full bg-[#e84e20]" />
        <h2 class="text-xl font-semibold tracking-[-0.6px] text-[#303841] dark:text-slate-100">Metadata Indikator</h2>
      </div>
      <div class="mt-2 h-0.5 w-full bg-[#e84e20]" />
    </div>

    <!-- Daftar Indikator -->
    <div v-for="(item, index) in indikator" :key="item.id ?? index" class="overflow-hidden rounded-xl border border-[#e5e7eb] bg-white dark:border-[#30363d] dark:bg-[#161b22]">
      <div class="bg-[#4e9090] px-6 py-4 text-base font-bold tracking-[0.4px] text-white flex items-center justify-between">
        <span>Indikator {{ index + 1 }}</span>
      </div>

      <div class="divide-y divide-[#f3f4f6] text-sm dark:divide-[#30363d]">
        <div class="grid grid-cols-1 md:grid-cols-12 px-6 py-3.5">
          <div class="md:col-span-4 text-sm font-semibold text-[#303841] dark:text-slate-300">Nama Indikator</div>
          <div class="md:col-span-8 text-sm font-semibold text-[#303841] dark:text-slate-100">{{ item.namaIndikator }}</div>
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
          <div class="md:col-span-4 text-sm font-semibold text-[#303841] dark:text-slate-300">Interpretasi</div>
          <div class="md:col-span-8 text-sm text-[#4b5563] dark:text-slate-300">{{ item.interpretasi }}</div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 px-6 py-3.5">
          <div class="md:col-span-4 text-sm font-semibold text-[#303841] dark:text-slate-300">Metode/Rumus Perhitungan
          </div>
          <div class="md:col-span-8 text-sm text-[#4b5563] dark:text-slate-300">{{ item.metodeRumus }}</div>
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
          <div class="md:col-span-4 text-sm font-semibold text-[#303841] dark:text-slate-300">Klasifikasi Penyajian</div>
          <div class="md:col-span-8 text-sm text-[#4b5563] dark:text-slate-300">{{ item.klasifikasiPenyajian }}</div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 px-6 py-3.5">
          <div class="md:col-span-4 text-sm font-semibold text-[#303841] dark:text-slate-300">Indikator Komposit</div>
          <div class="md:col-span-8 text-sm text-[#4b5563] dark:text-slate-300">{{ item.indikatorKomposit }}</div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 px-6 py-3.5">
          <div class="md:col-span-4 text-sm font-semibold text-[#303841] dark:text-slate-300">Level Estimasi</div>
          <div class="md:col-span-8 text-sm text-[#4b5563] dark:text-slate-300">{{ item.levelEstimasi }}</div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 px-6 py-3.5">
          <div class="md:col-span-4 text-sm font-semibold text-[#303841] dark:text-slate-300">Akses Umum</div>
          <div class="md:col-span-8 text-sm text-[#4b5563] dark:text-slate-300">{{ item.aksesUmum }}</div>
        </div>
      </div>
    </div>
  </div>
</template>
