<script setup lang="ts">
import { ref, computed, watch, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import AppBreadcrumb from '@/components/layout/AppBreadcrumb.vue'
import DatasetFilterBar from '@/components/dataset/DatasetFilterBar.vue'
import DatasetCard from '@/components/dataset/DatasetCard.vue'
import BasePagination from '@/components/base/BasePagination.vue'
import EmptyState from '@/components/common/EmptyState.vue'
import LoadingState from '@/components/common/LoadingState.vue'
import { datasets } from '@/data/datasets'
import { categories } from '@/data/categories'
import { agencies } from '@/data/agencies'
import type { SortOrder } from '@/types'

const route = useRoute()
const router = useRouter()

const q = ref('')
const category = ref('')
const agency = ref('')
const year = ref('')
const sort = ref<string>('latest')
const page = ref(1)
const perPage = ref(6)
const isLoading = ref(true)

// Sync from URL on mount
onMounted(() => {
  q.value = (route.query.q as string) || ''
  category.value = (route.query.category as string) || ''
  agency.value = (route.query.agency as string) || ''
  year.value = (route.query.year as string) || ''
  sort.value = (route.query.sort as string) || 'latest'
  const p = Number(route.query.page)
  if (p > 0) page.value = p

  setTimeout(() => { isLoading.value = false }, 400)
})

// Sync filters to URL
watch([q, category, agency, year, sort, page], () => {
  const query: Record<string, string> = {}
  if (q.value) query.q = q.value
  if (category.value) query.category = category.value
  if (agency.value) query.agency = agency.value
  if (year.value) query.year = year.value
  if (sort.value !== 'latest') query.sort = sort.value
  if (page.value > 1) query.page = String(page.value)
  router.replace({ query })
})

// Reset page when filters change
watch([q, category, agency, year, sort], () => {
  page.value = 1
})

const filteredDatasets = computed(() => {
  let result = [...datasets]

  if (q.value) {
    const search = q.value.toLowerCase()
    result = result.filter(d =>
      d.title.toLowerCase().includes(search) ||
      d.summary.toLowerCase().includes(search)
    )
  }

  if (category.value) {
    const cat = categories.find(c => c.slug === category.value)
    if (cat) result = result.filter(d => d.categoryId === cat.id)
  }

  if (agency.value) {
    const ag = agencies.find(a => a.slug === agency.value)
    if (ag) result = result.filter(d => d.agencyId === ag.id)
  }

  if (year.value) {
    const y = Number(year.value)
    result = result.filter(d => d.availableYears.includes(y))
  }

  switch (sort.value as SortOrder) {
    case 'latest':
      result.sort((a, b) => new Date(b.releaseDate).getTime() - new Date(a.releaseDate).getTime())
      break
    case 'oldest':
      result.sort((a, b) => new Date(a.releaseDate).getTime() - new Date(b.releaseDate).getTime())
      break
    case 'az':
      result.sort((a, b) => a.title.localeCompare(b.title))
      break
    case 'za':
      result.sort((a, b) => b.title.localeCompare(a.title))
      break
  }

  return result
})

const paginatedDatasets = computed(() => {
  const start = (page.value - 1) * perPage.value
  return filteredDatasets.value.slice(start, start + perPage.value)
})

function resetFilters() {
  q.value = ''
  category.value = ''
  agency.value = ''
  year.value = ''
  sort.value = 'latest'
  page.value = 1
}

const breadcrumbs = [
  { label: 'Beranda', to: '/' },
  { label: 'Katalog Dataset' },
]
</script>

<template>
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 mb-8">
    <AppBreadcrumb :items="breadcrumbs" />

    <div class="mb-6">
      <h1 class="text-2xl md:text-3xl font-bold mb-2" style="color: var(--text);">Katalog Dataset</h1>
      <p class="text-sm" style="color: var(--text-secondary);">
        Temukan dan unduh dataset publik yang tersedia di PortalData.
      </p>
    </div>

    <DatasetFilterBar
      v-model:q="q"
      v-model:category="category"
      v-model:agency="agency"
      v-model:year="year"
      v-model:sort="sort"
      @reset="resetFilters"
    />

    <LoadingState v-if="isLoading" type="cards" />

    <template v-else>
      <div v-if="paginatedDatasets.length > 0">
        <div class="grid grid-cols-1 md:grid-cols-1 gap-4 mb-6">
          <DatasetCard v-for="ds in paginatedDatasets" :key="ds.id" :dataset="ds" />
        </div>

        <BasePagination
          v-model:current-page="page"
          v-model:per-page="perPage"
          :total-items="filteredDatasets.length"
          :per-page-options="[6, 10, 12]"
        />
      </div>

      <EmptyState
        v-else
        message="Tidak ada dataset yang sesuai dengan filter."
        action-label="Reset Filter"
        @action="resetFilters"
      />
    </template>
  </div>
</template>
