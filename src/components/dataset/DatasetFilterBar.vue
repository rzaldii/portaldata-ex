<script setup lang="ts">
import BaseInput from '@/components/base/BaseInput.vue'
import BaseSelect from '@/components/base/BaseSelect.vue'
import BaseButton from '@/components/base/BaseButton.vue'
import { categories as staticCategories, isHiddenCategoryId, isHiddenCategoryName } from '@/data/categories'
import { datasets } from '@/data/datasets'
import { computed } from 'vue'

const props = defineProps<{
  q: string
  category: string
  agency: string
  year: string
  sort: string
  years?: number[]
  categories?: { id: number; nama: string; slug: string }[]
}>()

const emit = defineEmits<{
  'update:q': [value: string]
  'update:category': [value: string]
  'update:agency': [value: string]
  'update:year': [value: string]
  'update:sort': [value: string]
  reset: []
}>()

const categoryOptions = computed(() => {
  const list = props.categories && props.categories.length > 0 ? props.categories : staticCategories.map(c => ({ id: isNaN(Number(c.id)) ? c.id : Number(c.id), nama: c.name, slug: c.slug }))
  const visibleList = list.filter(c => !isHiddenCategoryId(c.id) && !isHiddenCategoryName(c.nama))
  const deduped = Array.from(new Map(visibleList.map((c) => [c.nama, c])).values())
  return [
    { value: '', label: 'Semua Kategori' },
    ...deduped.map(c => ({ value: String(c.id), label: c.nama })),
  ]
})

// const agencyOptions = computed(() => [
//   { value: '', label: 'Semua OPD' },
//   ...agencies.map(a => ({ value: a.slug, label: a.name })),
// ])

const yearOptions = computed(() => {
  const currentYear = Math.max(new Date().getFullYear(), 2026)
  const minYear = 2017
  const years = new Set<number>()
  for (let y = currentYear; y >= minYear; y--) {
    years.add(y)
  }
  datasets.forEach(d => d.availableYears?.forEach(y => years.add(y)))
  if (props.years && props.years.length > 0) {
    props.years.forEach(y => years.add(y))
  }
  const sorted = Array.from(years).sort((a, b) => b - a)
  return [
    { value: '', label: 'Semua Tahun' },
    ...sorted.map(y => ({ value: String(y), label: String(y) })),
  ]
})

const sortOptions = [
  { value: 'latest', label: 'Terbaru' },
  { value: 'oldest', label: 'Terlama' },
  { value: 'az', label: 'Judul A–Z' },
  { value: 'za', label: 'Judul Z–A' },
]

const hasActiveFilters = computed(() =>
  props.q || props.category || props.agency || props.year || props.sort !== 'latest'
)
</script>

<template>
  <div class="p-4 rounded-xl mb-6 space-y-3" :style="{
    backgroundColor: 'var(--bg-surface)',
    border: '1px solid var(--border)',
  }">
    <BaseInput :model-value="q" @update:model-value="emit('update:q', $event)" placeholder="Cari dataset..."
      :icon="true" />
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
      <BaseSelect :model-value="category" @update:model-value="emit('update:category', $event)"
        :options="categoryOptions" />
      <!-- <BaseSelect
        :model-value="agency"
        @update:model-value="emit('update:agency', $event)"
        :options="agencyOptions"
      /> -->
      <BaseSelect :model-value="year" @update:model-value="emit('update:year', $event)" :options="yearOptions" />
      <BaseSelect :model-value="sort" @update:model-value="emit('update:sort', $event)" :options="sortOptions" />
    </div>
    <div v-if="hasActiveFilters" class="flex justify-end">
      <BaseButton variant="ghost" size="sm" @click="emit('reset')">
        <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"
          stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round"
            d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
        Reset Filter
      </BaseButton>
    </div>
  </div>
</template>
