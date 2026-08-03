<script setup lang="ts">
import { computed, ref } from 'vue'
import type { ColumnDef } from '@/types'
import BaseInput from '@/components/base/BaseInput.vue'
import BaseButton from '@/components/base/BaseButton.vue'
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
  <div>
    <div class="flex flex-col sm:flex-row gap-3 mb-4">
      <BaseInput
        v-model="search"
        placeholder="Cari dalam tabel..."
        :icon="true"
        class="flex-1"
      />
      <div class="flex gap-2">
        <BaseButton variant="outline" size="sm" @click="handleDownloadCSV">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          CSV
        </BaseButton>
        <BaseButton variant="outline" size="sm" @click="handleDownloadExcel">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          Excel
        </BaseButton>
      </div>
    </div>

    <div class="overflow-x-auto rounded-xl" :style="{ border: '1px solid var(--border)' }">
      <table class="w-full text-sm">
        <thead>
          <tr :style="{ backgroundColor: 'var(--bg-surface)' }">
            <th
              v-for="col in columns"
              :key="col.key"
              class="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider whitespace-nowrap"
              :style="{ color: 'var(--text-secondary)', borderBottom: '1px solid var(--border)' }"
              :class="col.sortable ? 'cursor-pointer select-none hover:text-primary-700' : ''"
              @click="col.sortable && toggleSort(col.key)"
            >
              <span class="inline-flex items-center gap-1">
                {{ col.label }}
                <template v-if="col.sortable">
                  <svg v-if="sortKey === col.key" xmlns="http://www.w3.org/2000/svg" class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" :d="sortDir === 'asc' ? 'M5 15l7-7 7 7' : 'M19 9l-7 7-7-7'" />
                  </svg>
                  <svg v-else xmlns="http://www.w3.org/2000/svg" class="w-3.5 h-3.5 opacity-30" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
                  </svg>
                </template>
              </span>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="(row, i) in paginatedRows"
            :key="i"
            class="transition-colors"
            :style="{
              backgroundColor: i % 2 === 1 ? 'var(--table-stripe)' : 'transparent',
              borderBottom: '1px solid var(--border)',
            }"
          >
            <td
              v-for="col in columns"
              :key="col.key"
              class="px-4 py-3 whitespace-nowrap"
              :style="{ color: 'var(--text)' }"
            >
              {{ row[col.key] }}
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="mt-4">
      <BasePagination
        v-model:current-page="page"
        v-model:per-page="perPage"
        :total-items="filteredRows.length"
        :per-page-options="[10, 20, 50, 100]"
      />
    </div>
  </div>
</template>
