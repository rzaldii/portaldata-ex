<script setup lang="ts">
import type { MetadataItem } from '@/types'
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
    <div class="mb-4 flex justify-end">
      <button type="button"
        class="inline-flex items-center gap-2 rounded-md border border-[#d4d4d8] bg-white px-3.5 py-2 text-sm font-medium text-[#3f3f46] shadow-sm transition-colors hover:bg-[#f8f9fa] dark:border-[#30363d] dark:bg-[#161b22] dark:text-slate-200 dark:hover:bg-[#21262d]"
        @click="handleDownloadPDF">
        <img src="/images/pdf.png" class="h-4 w-4" alt="Download PDF">
        PDF
      </button>
    </div>

    <div class="overflow-hidden rounded-xl border border-[#e5e7eb] bg-white dark:border-[#30363d] dark:bg-[#161b22]">
      <div v-for="field in metadataFields" :key="field.key"
        class="flex flex-col border-b border-[#f3f4f6] last:border-b-0 dark:border-[#30363d] sm:flex-row">
        <div class="w-full shrink-0 px-4 py-3 text-sm font-semibold text-[#303841] dark:text-slate-200 sm:w-56">
          {{ field.label }}
        </div>
        <div class="px-4 py-3 text-sm text-[#4b5563] dark:text-slate-300">
          {{ metadata[field.key] }}
        </div>
      </div>
    </div>
  </div>
</template>
