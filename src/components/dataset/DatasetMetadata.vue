<script setup lang="ts">
import type { MetadataItem } from '@/types'
import BaseButton from '@/components/base/BaseButton.vue'
import { useDownload } from '@/composables/useDownload'

const props = defineProps<{
  metadata: MetadataItem
  title: string
}>()

const { downloadMetadataPDF } = useDownload()

const metadataFields: { key: keyof MetadataItem; label: string }[] = [
  { key: 'kode', label: 'Kode' },
  { key: 'nama', label: 'Nama' },
  { key: 'konsep', label: 'Konsep' },
  { key: 'definisi', label: 'Definisi' },
  { key: 'metodeRumusPerhitungan', label: 'Metode/Rumus Perhitungan' },
  { key: 'ukuran', label: 'Ukuran' },
  { key: 'satuan', label: 'Satuan' },
  { key: 'klasifikasi', label: 'Klasifikasi' },
  { key: 'topik', label: 'Topik' },
  { key: 'subTopik', label: 'Sub Topik' },
  { key: 'interpretasi', label: 'Interpretasi' },
  { key: 'produsenData', label: 'Produsen Data' },
  { key: 'bidangUrusan', label: 'Bidang Urusan' },
  { key: 'frekuensi', label: 'Frekuensi' },
  { key: 'kodeSdsn', label: 'Kode SDSN' },
]

function handleDownloadPDF() {
  const data: Record<string, string> = {}
  for (const field of metadataFields) {
    data[field.label] = props.metadata[field.key]
  }
  downloadMetadataPDF(data, props.title)
}
</script>

<template>
  <div>
    <div class="flex justify-end mb-4">
      <BaseButton variant="outline" size="sm" @click="handleDownloadPDF">
        <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
        </svg>
        Unduh PDF
      </BaseButton>
    </div>

    <div class="rounded-xl overflow-hidden" :style="{ border: '1px solid var(--border)' }">
      <div
        v-for="(field, i) in metadataFields"
        :key="field.key"
        class="flex flex-col sm:flex-row"
        :style="{
          borderBottom: i < metadataFields.length - 1 ? '1px solid var(--border)' : 'none',
          backgroundColor: i % 2 === 0 ? 'var(--bg-surface)' : 'var(--card-bg)',
        }"
      >
        <div
          class="px-4 py-3 text-sm font-semibold sm:w-56 shrink-0"
          :style="{ color: 'var(--text-secondary)' }"
        >
          {{ field.label }}
        </div>
        <div class="px-4 py-3 text-sm" :style="{ color: 'var(--text)' }">
          {{ metadata[field.key] }}
        </div>
      </div>
    </div>
  </div>
</template>
