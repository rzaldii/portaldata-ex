<script setup lang="ts">
import type { ApiPublication } from '@/api/publication.api';
import iconDownload from '@/assets/publication/icon-download.svg';
import iconPrint from '@/assets/publication/icon-print.svg';

const props = defineProps<{
  publication: ApiPublication;
}>();

const emit = defineEmits<{
  (e: 'click', pub: ApiPublication): void;
  (e: 'print', pub: ApiPublication): void;
  (e: 'download', pub: ApiPublication): void;
}>();
</script>

<template>
  <article
    class="flex h-full flex-col overflow-hidden rounded-[8px] border border-[#e2e8f0] bg-white p-px shadow-[0px_4px_6px_-1px_rgba(15,23,42,0.08),0px_2px_4px_-2px_rgba(15,23,42,0.05)] dark:border-[#30363d] dark:bg-[#161b22]"
  >
    <!-- PDF viewer emulation area -->
    <div class="border-b border-[#e2e8f0] bg-[#f1f5f9] px-3 pb-[13px] pt-3 dark:border-[#30363d] dark:bg-[#21262d]">
      <!-- Toolbar -->
      <div class="flex items-center justify-between rounded-tl-[2px] rounded-tr-[2px] bg-[#4e9090] px-3 py-[6px]">
        <div class="h-2 w-2 rounded-full bg-[#475569]"></div>
        <div class="flex items-center">
          <button
            type="button"
            title="Unduh PDF"
            class="transition-opacity hover:opacity-80"
            @click.stop="emit('download', publication)"
          >
            <img :src="iconDownload" alt="Unduh" />
          </button>
          <button
            type="button"
            title="Cetak dokumen"
            class="pl-2 transition-opacity hover:opacity-80"
            @click.stop="emit('print', publication)"
          >
            <img :src="iconPrint" alt="Cetak" />
          </button>
          <span class="pl-2 text-[10px] leading-4 text-[#64748b]">⋮</span>
        </div>
      </div>

      <!-- Document canvas -->
      <div class="relative h-[192px] border-b border-l border-r border-[#cbd5e1] bg-white dark:border-[#30363d] dark:bg-[#0d1117]">
        <iframe
          :src="`${publication.file_url}#toolbar=0&navpanes=0&view=FitH`"
          class="absolute inset-0 h-full w-full border-0"
          title="Pratinjau PDF"
          loading="lazy"
        ></iframe>
        <!-- Simulated scrollbar -->
        <div class="pointer-events-none absolute bottom-0 right-0 top-0 w-[6px] bg-[#e2e8f0] dark:bg-[#30363d]">
          <div class="h-8 w-full bg-[#94a3b8]"></div>
        </div>
      </div>
    </div>

    <!-- Details & CTA -->
    <div class="flex flex-1 flex-col justify-between p-4">
      <h3
        class="h-[38.5px] cursor-pointer overflow-hidden text-sm font-bold leading-[19.25px] text-[#0f172a] line-clamp-2 transition-colors hover:text-[#4e9090] dark:text-slate-100"
        @click="emit('click', publication)"
      >
        {{ publication.file_name }}
      </h3>
      <div class="mt-3 flex items-center justify-between border-t border-[#f1f5f9] pt-[17px] dark:border-[#30363d]">
        <svg class="h-3.5 w-3.5 text-[#64748b] dark:text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
          <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
        </svg>
        <button
          type="button"
          class="rounded-[4px] bg-[#4e9090] px-[14px] py-[6px] text-xs leading-4 text-white transition-colors hover:bg-[#437e7e]"
          @click.stop="emit('click', publication)"
        >
          Lihat
        </button>
      </div>
    </div>
  </article>
</template>
