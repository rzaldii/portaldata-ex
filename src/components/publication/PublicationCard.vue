<script setup lang="ts">
import type { ApiPublication } from '@/api/publication.api';
import BaseCard from '@/components/base/BaseCard.vue';

const props = defineProps<{
  publication: ApiPublication;
}>();

const emit = defineEmits<{
  (e: 'click', pub: ApiPublication): void;
  (e: 'drive', pub: ApiPublication): void;
  (e: 'print', pub: ApiPublication): void;
  (e: 'download', pub: ApiPublication): void;
}>();
</script>

<template>
  <BaseCard
    hoverable
    :padding="false"
    class="flex flex-col justify-between overflow-hidden group h-full"
  >
    <!-- Top Action Bar -->
    <div class="bg-primary-600 px-4 py-2 flex items-center justify-between text-white">
      <div class="flex items-center space-x-2">
        <div class="w-2 h-2 rounded-full bg-primary-400"></div>
        <span class="text-xs font-medium  opacity-80">Dokumen PDF</span>
      </div>
      <div class="flex items-center space-x-1">
        <!-- Google Drive Icon with + on top-right -->
        <!-- <button
          type="button"
          class="p-1.5 hover:bg-primary-500 rounded-md transition-colors relative"
          title="Simpan ke Google Drive"
          @click.stop="emit('drive', publication)"
        >
          <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M7 19l-4-7 4-7h10l4 7-4 7H7z"/>
            <path d="M9 12h6"/>
            <path d="M12 9v6"/>
          </svg>
          <div class="absolute -top-0.5 -right-0.5 bg-primary-600 rounded-full p-0.5 border border-white/40">
            <svg class="w-2.5 h-2.5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">
              <line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line>
            </svg>
          </div>
        </button> -->

        <!-- Printer Icon -->
        <!-- <button
          type="button"
          class="p-1.5 hover:bg-primary-500 rounded-md transition-colors"
          title="Cetak Dokumen"
          @click.stop="emit('print', publication)"
        >
          <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path>
            <rect x="6" y="14" width="12" height="8"></rect>
          </svg>
        </button> -->

        <!-- Download Icon (Moved to the far right) -->
        <button
          type="button"
          class="p-1.5 hover:bg-primary-500 rounded-md transition-colors"
          title="Unduh PDF"
          @click.stop="emit('download', publication)"
        >
          <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
            <polyline points="7 10 12 15 17 10"></polyline>
            <line x1="12" y1="15" x2="12" y2="3"></line>
          </svg>
        </button>
      </div>
    </div>

    <!-- Preview Box (Scrollable) -->
    <div class="bg-slate-100 dark:bg-slate-900 h-56 sm:h-72 relative overflow-hidden">
      <iframe
        :src="`${publication.file_url}#toolbar=0&navpanes=0&view=FitH`"
        class="w-full h-full border-0"
        title="PDF Preview"
      ></iframe>
    </div>

    <!-- Content -->
    <div class="p-5 flex flex-col flex-grow justify-start">
      <h3 
        class="font-bold text-slate-900 dark:text-slate-100 text-base line-clamp-3 hover:text-primary-600 cursor-pointer transition-colors"
        @click="emit('click', publication)"
      >
        {{ publication.file_name }}
      </h3>
    </div>
  </BaseCard>
</template>
