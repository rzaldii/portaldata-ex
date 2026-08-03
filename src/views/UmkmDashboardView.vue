<script setup lang="ts">
import { ref, computed } from 'vue'
import AppBreadcrumb from '@/components/layout/AppBreadcrumb.vue'
import DemoDataNotice from '@/components/common/DemoDataNotice.vue'
import BaseSelect from '@/components/base/BaseSelect.vue'
import BaseButton from '@/components/base/BaseButton.vue'
import UmkmMap from '@/components/dashboard/UmkmMap.vue'
import UmkmList from '@/components/dashboard/UmkmList.vue'
import CategoryDistributionChart from '@/components/dashboard/CategoryDistributionChart.vue'
import { umkmPoints, kecamatanList, jenisUsahaOptions, skalaUsahaOptions } from '@/data/umkmPoints'
import type { UmkmPoint } from '@/types'

const breadcrumbs = [
  { label: 'Beranda', to: '/' },
  { label: 'Dashboard', to: '/dashboard' },
  { label: 'Sebaran UMKM' },
]

const filterKecamatan = ref('')
const filterJenis = ref('')
const filterSkala = ref('')

const kecamatanOptions = computed(() => [
  { value: '', label: 'Semua Kecamatan' },
  ...kecamatanList.map(k => ({ value: k, label: k })),
])

const jenisOptions = computed(() => [
  { value: '', label: 'Semua Jenis Usaha' },
  ...jenisUsahaOptions.map(j => ({ value: j, label: j })),
])

const skalaOptions = computed(() => [
  { value: '', label: 'Semua Skala' },
  ...skalaUsahaOptions.map(s => ({ value: s, label: s })),
])

const filteredPoints = computed(() => {
  let result = [...umkmPoints]
  if (filterKecamatan.value) result = result.filter(p => p.kecamatan === filterKecamatan.value)
  if (filterJenis.value) result = result.filter(p => p.jenisUsaha === filterJenis.value)
  if (filterSkala.value) result = result.filter(p => p.skalaUsaha === filterSkala.value)
  return result
})

// KPI
const totalUmkm = computed(() => filteredPoints.value.length)
const jumlahKecamatan = computed(() => new Set(filteredPoints.value.map(p => p.kecamatan)).size)
const kategoriFavorit = computed(() => {
  const counts: Record<string, number> = {}
  filteredPoints.value.forEach(p => { counts[p.jenisUsaha] = (counts[p.jenisUsaha] || 0) + 1 })
  const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1])
  return sorted[0]?.[0] || '-'
})
const jumlahMikro = computed(() => filteredPoints.value.filter(p => p.skalaUsaha === 'Mikro').length)

// Distribution for horizontal bar
const jenisDistribution = computed(() => {
  const counts: Record<string, number> = {}
  filteredPoints.value.forEach(p => { counts[p.jenisUsaha] = (counts[p.jenisUsaha] || 0) + 1 })
  return Object.entries(counts).sort((a, b) => b[1] - a[1]) as [string, number][]
})

// Map interaction
const umkmMapRef = ref<InstanceType<typeof UmkmMap> | null>(null)
const selectedPoint = ref<UmkmPoint | null>(null)

function handleSelectPoint(point: UmkmPoint) {
  selectedPoint.value = point
  umkmMapRef.value?.focusOnPoint(point)
}

function resetFilters() {
  filterKecamatan.value = ''
  filterJenis.value = ''
  filterSkala.value = ''
}
</script>

<template>
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
    <AppBreadcrumb :items="breadcrumbs" />

    <div class="mb-6">
      <h1 class="text-2xl md:text-3xl font-bold mb-2" style="color: var(--text);">Dashboard Sebaran UMKM</h1>
      <p class="text-sm" style="color: var(--text-secondary);">
        Visualisasi sebaran lokasi dan kategori UMKM di Kabupaten Malang.
      </p>
    </div>

    <DemoDataNotice class="mb-6" />

    <!-- Filters -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
      <BaseSelect v-model="filterKecamatan" :options="kecamatanOptions" />
      <BaseSelect v-model="filterJenis" :options="jenisOptions" />
      <BaseSelect v-model="filterSkala" :options="skalaOptions" />
      <BaseButton variant="outline" @click="resetFilters" class="w-full">Reset Filter</BaseButton>
    </div>

    <!-- KPI -->
    <div class="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
      <div class="p-4 rounded-xl text-center" :style="{ backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border)' }">
        <div class="text-2xl font-bold text-primary-700">{{ totalUmkm }}</div>
        <div class="text-xs mt-1" style="color: var(--text-muted);">Total UMKM</div>
      </div>
      <div class="p-4 rounded-xl text-center" :style="{ backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border)' }">
        <div class="text-2xl font-bold text-primary-700">{{ jumlahKecamatan }}</div>
        <div class="text-xs mt-1" style="color: var(--text-muted);">Kecamatan</div>
      </div>
      <div class="p-4 rounded-xl text-center" :style="{ backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border)' }">
        <div class="text-2xl font-bold text-primary-700 text-base">{{ kategoriFavorit }}</div>
        <div class="text-xs mt-1" style="color: var(--text-muted);">Kategori Terbanyak</div>
      </div>
      <div class="p-4 rounded-xl text-center" :style="{ backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border)' }">
        <div class="text-2xl font-bold text-primary-700">{{ jumlahMikro }}</div>
        <div class="text-xs mt-1" style="color: var(--text-muted);">Skala Mikro</div>
      </div>
    </div>

    <!-- Map + List -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
      <div class="lg:col-span-2">
        <UmkmMap
          ref="umkmMapRef"
          :points="filteredPoints"
          :selected-point="selectedPoint"
          @select-point="handleSelectPoint"
        />
      </div>

      <div class="lg:col-span-1">
        <UmkmList
          :points="filteredPoints"
          :selected-point-id="selectedPoint?.id || null"
          @select-point="handleSelectPoint"
        />
      </div>
    </div>

    <!-- Distribution Chart -->
    <CategoryDistributionChart
      :distribution="jenisDistribution"
      :total="totalUmkm"
      class="mb-4"
    />
  </div>
</template>
