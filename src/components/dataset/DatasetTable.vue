<script setup lang="ts">
import { computed, ref } from 'vue'
import type { ColumnDef } from '@/types'
import BaseInput from '@/components/base/BaseInput.vue'
import BasePagination from '@/components/base/BasePagination.vue'
import { useDownload } from '@/composables/useDownload'

const props = defineProps<{
  rows: Record<string, string | number>[]
  columns: ColumnDef[]
  title: string
}>()

const { downloadCSV, downloadExcel } = useDownload()

const search = ref('')
const sortKey = ref('')
const sortDir = ref<'asc' | 'desc'>('asc')
const page = ref(1)
const perPage = ref(10)

const filteredRows = computed(() => {
  let result = [...props.rows]

  if (search.value) {
    const s = search.value.toLowerCase()
    result = result.filter(row =>
      Object.values(row).some(v => String(v).toLowerCase().includes(s))
    )
  }

  if (sortKey.value) {
    result.sort((a, b) => {
      const va = a[sortKey.value]
      const vb = b[sortKey.value]
      let cmp = 0
      if (typeof va === 'number' && typeof vb === 'number') {
        cmp = va - vb
      } else {
        cmp = String(va).localeCompare(String(vb))
      }
      return sortDir.value === 'desc' ? -cmp : cmp
    })
  }

  return result
})

const paginatedRows = computed(() => {
  const start = (page.value - 1) * perPage.value
  return filteredRows.value.slice(start, start + perPage.value)
})

function toggleSort(key: string) {
  if (sortKey.value === key) {
    sortDir.value = sortDir.value === 'asc' ? 'desc' : 'asc'
  } else {
    sortKey.value = key
    sortDir.value = 'asc'
  }
}

function handleDownloadCSV() {
  downloadCSV(props.rows, props.columns, props.title.replace(/\s+/g, '_'))
}

function handleDownloadExcel() {
  downloadExcel(props.rows, props.columns, props.title.replace(/\s+/g, '_'))
}
</script>

<template>
  <div class="rounded-lg border border-[#e5e7eb] bg-white p-4 dark:border-[#30363d] dark:bg-[#161b22] md:p-6">
    <div class="mb-4 flex flex-col gap-3 sm:flex-row">
      <BaseInput v-model="search" placeholder="Cari dalam tabel..." :icon="true" class="flex-1" />
      <div class="flex gap-2">
        <button type="button"
          class="inline-flex items-center gap-1.5 rounded bg-[#333cc3] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#2a30a8]"
          @click="handleDownloadCSV">
          <img src="/images/csv.png" class="h-3.5 w-3.5" alt="Download CSV">
          CSV
        </button>
        <button type="button"
          class="inline-flex items-center gap-1.5 rounded bg-[#107c41] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0d6636]"
          @click="handleDownloadExcel">
          <img src="/images/excel.png" class="h-3.5 w-3.5" alt="Download Excel">
          Excel
        </button>
      </div>
    </div>

    <div class="overflow-x-auto rounded-md border border-[#e5e7eb] dark:border-[#30363d]">
      <table class="w-full border-collapse text-sm">
        <thead>
          <tr class="divide-x divide-[#4e9090]">
            <th v-for="col in columns" :key="col.key"
              class="whitespace-nowrap bg-[#4e9090] px-4 py-3 text-left text-xs font-bold uppercase tracking-[0.6px] text-white"
              :class="col.sortable ? 'cursor-pointer select-none hover:bg-[#439090]' : ''"
              @click="col.sortable && toggleSort(col.key)">
              <span class="inline-flex items-center gap-1">
                {{ col.label }}
                <template v-if="col.sortable">
                  <svg v-if="sortKey === col.key" xmlns="http://www.w3.org/2000/svg" class="h-3.5 w-3.5" fill="none"
                    viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round"
                      :d="sortDir === 'asc' ? 'M5 15l7-7 7 7' : 'M19 9l-7 7-7-7'" />
                  </svg>
                  <svg v-else xmlns="http://www.w3.org/2000/svg" class="h-3.5 w-3.5 opacity-30" fill="none"
                    viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round"
                      d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
                  </svg>
                </template>
              </span>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(row, i) in paginatedRows" :key="i"
            class="divide-x divide-[#f3f4f6] border-b border-[#e5e7eb] transition-colors last:border-b-0 dark:divide-[#30363d] dark:border-[#30363d]"
            :class="i % 2 === 1 ? 'bg-[#fafafa] dark:bg-[#1c2333]' : 'bg-white dark:bg-[#161b22]'">
            <td v-for="col in columns" :key="col.key" class="whitespace-nowrap px-4 py-3 text-[#303841] dark:text-slate-200">
              {{ row[col.key] }}
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="mt-4">
      <BasePagination v-model:current-page="page" v-model:per-page="perPage" :total-items="filteredRows.length"
        :per-page-options="[10, 20, 50, 100]" />
    </div>
  </div>
</template>
