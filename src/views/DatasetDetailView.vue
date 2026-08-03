<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import AppBreadcrumb from '@/components/layout/AppBreadcrumb.vue'
import DemoDataNotice from '@/components/common/DemoDataNotice.vue'
import BaseBadge from '@/components/base/BaseBadge.vue'
import DatasetSummary from '@/components/dataset/DatasetSummary.vue'
import DatasetTabs from '@/components/dataset/DatasetTabs.vue'
import DatasetTable from '@/components/dataset/DatasetTable.vue'
import DatasetMetadata from '@/components/dataset/DatasetMetadata.vue'
import DatasetChart from '@/components/dataset/DatasetChart.vue'
import LoadingState from '@/components/common/LoadingState.vue'
import ErrorState from '@/components/common/ErrorState.vue'
import { datasets } from '@/data/datasets'
import { datasetRows } from '@/data/datasetRows'
import { categories } from '@/data/categories'
import { agencies } from '@/data/agencies'

const route = useRoute()
const activeTab = ref<'tabel' | 'metadata' | 'grafik'>('tabel')
const isLoading = ref(true)

const dataset = computed(() => {
  return datasets.find(d => d.slug === route.params.slug)
})

const rows = computed(() => {
  if (!dataset.value) return []
  const dr = datasetRows.find(r => r.datasetId === dataset.value!.id)
  return dr?.rows || []
})

const categoryName = computed(() => {
  if (!dataset.value) return ''
  return categories.find(c => c.id === dataset.value!.categoryId)?.name || ''
})

const agencyName = computed(() => {
  if (!dataset.value) return ''
  return agencies.find(a => a.id === dataset.value!.agencyId)?.name || ''
})

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })
}

const breadcrumbs = computed(() => [
  { label: 'Beranda', to: '/' },
  { label: 'Dataset', to: '/dataset' },
  { label: dataset.value?.title || '...' },
])

const tabs = [
  { id: 'tabel' as const, label: 'Tabel' },
  { id: 'metadata' as const, label: 'Metadata Indikator' },
  { id: 'grafik' as const, label: 'Grafik' },
]

onMounted(() => {
  setTimeout(() => { isLoading.value = false }, 300)
})
</script>

<template>
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
    <LoadingState v-if="isLoading" type="detail" />

    <ErrorState v-else-if="!dataset" message="Dataset tidak ditemukan." @retry="$router.push('/dataset')" />

    <template v-else>
      <AppBreadcrumb :items="breadcrumbs" />

      <!-- Header -->
      <div class="mb-6">
        <div class="flex flex-wrap items-center gap-2 mb-3">
          <BaseBadge variant="primary">{{ categoryName }}</BaseBadge>
          <BaseBadge variant="warning">Data Demonstrasi</BaseBadge>
        </div>
        <h1 class="text-2xl md:text-3xl font-bold mb-3" style="color: var(--text);">{{ dataset.title }}</h1>
        <p class="text-sm mb-4" style="color: var(--text-secondary);">{{ dataset.description }}</p>

        <div class="flex flex-wrap gap-x-6 gap-y-2 text-xs" style="color: var(--text-muted);">
          <span class="inline-flex items-center gap-1.5">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
            {{ agencyName }}
          </span>
          <span>Rilis: {{ formatDate(dataset.releaseDate) }}</span>
          <span>Diperbarui: {{ formatDate(dataset.updatedAt) }}</span>
          <span>Frekuensi: {{ dataset.frequency }}</span>
        </div>
      </div>

      <DemoDataNotice class="mb-6" />

      <!-- Summary Stats -->
      <DatasetSummary :statistics="dataset.summaryStatistics" />

      <!-- Tabs -->
      <DatasetTabs
        :active-tab="activeTab"
        :tabs="tabs"
        @update:active-tab="activeTab = $event as 'tabel' | 'metadata' | 'grafik'"
      />

      <!-- Tab Content -->
      <div>
        <DatasetTable
          v-if="activeTab === 'tabel'"
          :rows="rows"
          :columns="dataset.columns"
          :title="dataset.title"
        />
        <DatasetMetadata
          v-else-if="activeTab === 'metadata'"
          :metadata="dataset.metadata"
          :title="dataset.title"
        />
        <DatasetChart
          v-else-if="activeTab === 'grafik'"
          :rows="rows"
          :chart-config="dataset.chartConfig"
          :title="dataset.title"
        />
      </div>
    </template>
  </div>
</template>
