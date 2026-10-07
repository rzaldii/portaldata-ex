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
  { key: 'ukuran', label: 'Ukuran' },
  { key: 'satuan', label: 'Satuan' },
  { key: 'produsenData', label: 'Produsen Data' },
  { key: 'bidangUrusan', label: 'Bidang Urusan' },
  { key: 'frekuensi', label: 'Frekuensi' },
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
      <BaseButton variant="outline" class="bg-red-500 hover:bg-red-600 text-white px-4 py-2" size="sm"
        @click="handleDownloadPDF">
        <img src="/images/pdf.png" class="w-6 h-6" alt="Download PDF">
        <span class="text-white">PDF</span>
      </BaseButton>
    </div>

    <div class="rounded-xl overflow-hidden" :style="{ border: '1px solid var(--border)' }">
      <div v-for="(field, i) in metadataFields" :key="field.key" class="flex flex-col sm:flex-row" :style="{
        borderBottom: i < metadataFields.length - 1 ? '1px solid var(--border)' : 'none',
        backgroundColor: i % 2 === 0 ? 'var(--bg-surface)' : 'var(--card-bg)',
      }">
        <div class="px-4 py-3 text-sm font-semibold sm:w-56 shrink-0" :style="{ color: 'var(--text-secondary)' }">
          {{ field.label }}
        </div>
        <div class="px-4 py-3 text-sm" :style="{ color: 'var(--text)' }">
          {{ metadata[field.key] }}
        </div>
      </div>
    </div>
  </div>
</template>
