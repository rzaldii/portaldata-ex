<script setup lang="ts">
import { ref, computed } from 'vue'
import PageContainer from '@/components/layout/PageContainer.vue'
import AppBreadcrumb from '@/components/layout/AppBreadcrumb.vue'
// import DemoDataNotice from '@/components/common/DemoDataNotice.vue'
import BaseSelect from '@/components/base/BaseSelect.vue'
import BaseButton from '@/components/base/BaseButton.vue'
import CommodityTrendChart from '@/components/dashboard/CommodityTrendChart.vue'
import VChart from 'vue-echarts'
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { BarChart } from 'echarts/charts'
import { TitleComponent, TooltipComponent, GridComponent } from 'echarts/components'
import { commodityPrices, komoditasOptions, periodeOptions } from '@/data/commodityPrices'

use([CanvasRenderer, BarChart, TitleComponent, TooltipComponent, GridComponent])

const breadcrumbs = [
  { label: 'Beranda', to: '/' },
  { label: 'Dashboard', to: '/dashboard' },
  { label: 'Harga Komoditas' },
]

const filterKomoditas = ref('')
const filterPeriode = ref('Semua')

const komoditasSelectOptions = computed(() => [
  { value: '', label: 'Semua Komoditas' },
  ...komoditasOptions.map(k => ({ value: k, label: k })),
])

const periodeSelectOptions = computed(() =>
  periodeOptions.map(p => ({ value: p, label: p }))
)

const filteredPrices = computed(() => {
  let result = [...commodityPrices]

  if (filterKomoditas.value) {
    result = result.filter(p => p.komoditas === filterKomoditas.value)
  }

  if (filterPeriode.value !== 'Semua') {
    const allDates = [...new Set(commodityPrices.map(p => p.tanggal))]
    let sliceCount = allDates.length
    if (filterPeriode.value === '3 Bulan Terakhir') sliceCount = 3
    else if (filterPeriode.value === '6 Bulan Terakhir') sliceCount = 6
    else if (filterPeriode.value === '12 Bulan Terakhir') sliceCount = 12

    const recentDates = allDates.slice(-sliceCount)
    result = result.filter(p => recentDates.includes(p.tanggal))
  }

  return result
})

// KPI
const hargaTerbaru = computed(() => {
  if (filterKomoditas.value) {
    const prices = filteredPrices.value.filter(p => p.komoditas === filterKomoditas.value)
    const latest = prices[prices.length - 1]
    return latest ? `Rp ${latest.harga.toLocaleString('id-ID')}` : '-'
  }
  return '-'
})

const hargaTertinggi = computed(() => {
  const prices = filteredPrices.value
  if (prices.length === 0) return '-'
  const max = Math.max(...prices.map(p => p.harga))
  return `Rp ${max.toLocaleString('id-ID')}`
})

const hargaTerendah = computed(() => {
  const prices = filteredPrices.value
  if (prices.length === 0) return '-'
  const min = Math.min(...prices.map(p => p.harga))
  return `Rp ${min.toLocaleString('id-ID')}`
})

const perubahanPersen = computed(() => {
  const target = filterKomoditas.value || 'Beras'
  const prices = filteredPrices.value.filter(p => p.komoditas === target)
  if (prices.length < 2) return '0%'
  const first = prices[0].harga
  const last = prices[prices.length - 1].harga
  const change = ((last - first) / first * 100).toFixed(1)
  return `${Number(change) >= 0 ? '+' : ''}${change}%`
})

// Bar chart - comparison (latest prices)
const comparisonChartOption = computed(() => {
  const isDark = document.documentElement.classList.contains('dark')
  const textColor = isDark ? '#b1bac4' : '#495057'
  const borderColor = isDark ? '#30363d' : '#dee2e6'

  const dates = [...new Set(filteredPrices.value.map(p => p.tanggal))]
  const latestDate = dates[dates.length - 1]
  const latestPrices = filteredPrices.value.filter(p => p.tanggal === latestDate)

  return {
    tooltip: {
      trigger: 'axis' as const,
      backgroundColor: isDark ? '#1c2333' : '#ffffff',
      borderColor,
      textStyle: { color: textColor, fontSize: 12 },
    },
    grid: { left: '3%', right: '4%', bottom: '10%', containLabel: true },
    color: ['#a82145'],
    xAxis: {
      type: 'category' as const,
      data: latestPrices.map(p => p.komoditas),
      axisLabel: { color: textColor, fontSize: 11 },
      axisLine: { lineStyle: { color: borderColor } },
    },
    yAxis: {
      type: 'value' as const,
      name: 'Rp/kg',
      nameTextStyle: { color: textColor },
      splitLine: { lineStyle: { color: borderColor } },
      axisLabel: { color: textColor, fontSize: 10 },
    },
    textStyle: { fontFamily: 'Inter, sans-serif' },
    series: [{
      type: 'bar',
      data: latestPrices.map(p => p.harga),
      itemStyle: { borderRadius: [4, 4, 0, 0] },
      barMaxWidth: 48,
    }],
  }
})

// Price table
const latestPriceTable = computed(() => {
  const dates = [...new Set(filteredPrices.value.map(p => p.tanggal))]
  const latestDate = dates[dates.length - 1]
  return filteredPrices.value.filter(p => p.tanggal === latestDate)
})

function resetFilters() {
  filterKomoditas.value = ''
  filterPeriode.value = 'Semua'
}
</script>

<template>
  <PageContainer>
    <AppBreadcrumb :items="breadcrumbs" />

    <div class="mb-6">
      <h1 class="text-2xl md:text-3xl font-bold mb-2" style="color: var(--text);">Panel Harga Komoditas</h1>
      <p class="text-sm" style="color: var(--text-secondary);">
        Visualisasi tren dan perbandingan harga beberapa komoditas.
      </p>
    </div>

    <!-- Filters -->
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
      <BaseSelect v-model="filterKomoditas" :options="komoditasSelectOptions" />
      <BaseSelect v-model="filterPeriode" :options="periodeSelectOptions" />
      <BaseButton variant="outline" @click="resetFilters" class="w-full">Reset Filter</BaseButton>
    </div>

    <!-- KPI -->
    <div class="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
      <div class="p-4 rounded-xl text-center" :style="{ backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border)' }">
        <div class="text-lg font-bold text-primary-700">{{ hargaTerbaru }}</div>
        <div class="text-xs mt-1" style="color: var(--text-muted);">Harga Terbaru</div>
      </div>
      <div class="p-4 rounded-xl text-center" :style="{ backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border)' }">
        <div class="text-lg font-bold text-primary-700">{{ hargaTertinggi }}</div>
        <div class="text-xs mt-1" style="color: var(--text-muted);">Harga Tertinggi</div>
      </div>
      <div class="p-4 rounded-xl text-center" :style="{ backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border)' }">
        <div class="text-lg font-bold text-primary-700">{{ hargaTerendah }}</div>
        <div class="text-xs mt-1" style="color: var(--text-muted);">Harga Terendah</div>
      </div>
      <div class="p-4 rounded-xl text-center" :style="{ backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border)' }">
        <div class="text-lg font-bold" :class="perubahanPersen.startsWith('+') ? 'text-green-600' : perubahanPersen.startsWith('-') ? 'text-red-600' : 'text-primary-700'">
          {{ perubahanPersen }}
        </div>
        <div class="text-xs mt-1" style="color: var(--text-muted);">Perubahan</div>
      </div>
    </div>

    <!-- Charts -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
      <CommodityTrendChart
        :prices="filteredPrices"
        :selected-komoditas="filterKomoditas"
      />

      <div class="rounded-xl p-4" :style="{ border: '1px solid var(--border)', backgroundColor: 'var(--card-bg)' }">
        <h3 class="text-sm font-semibold mb-3" style="color: var(--text);">Perbandingan Harga Terbaru</h3>
        <VChart :option="comparisonChartOption" autoresize style="height: 350px;" />
      </div>
    </div>

    <!-- Price Table -->
    <div class="rounded-xl overflow-hidden" :style="{ border: '1px solid var(--border)' }">
      <div class="px-4 py-3 font-semibold text-sm" :style="{ backgroundColor: 'var(--bg-surface)', borderBottom: '1px solid var(--border)', color: 'var(--text)' }">
        Harga Komoditas Terbaru
      </div>
      <table class="w-full text-sm">
        <thead>
          <tr :style="{ backgroundColor: 'var(--bg-surface)' }">
            <th class="px-4 py-3 text-left text-xs font-semibold uppercase" :style="{ color: 'var(--text-secondary)', borderBottom: '1px solid var(--border)' }">Komoditas</th>
            <th class="px-4 py-3 text-left text-xs font-semibold uppercase" :style="{ color: 'var(--text-secondary)', borderBottom: '1px solid var(--border)' }">Harga</th>
            <th class="px-4 py-3 text-left text-xs font-semibold uppercase" :style="{ color: 'var(--text-secondary)', borderBottom: '1px solid var(--border)' }">Satuan</th>
            <th class="px-4 py-3 text-left text-xs font-semibold uppercase" :style="{ color: 'var(--text-secondary)', borderBottom: '1px solid var(--border)' }">Periode</th>
            <th class="px-4 py-3 text-left text-xs font-semibold uppercase" :style="{ color: 'var(--text-secondary)', borderBottom: '1px solid var(--border)' }">Sumber</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="(item, i) in latestPriceTable"
            :key="item.id"
            :style="{
              backgroundColor: i % 2 === 1 ? 'var(--table-stripe)' : 'transparent',
              borderBottom: '1px solid var(--border)',
            }"
          >
            <td class="px-4 py-3 font-medium" :style="{ color: 'var(--text)' }">{{ item.komoditas }}</td>
            <td class="px-4 py-3" :style="{ color: 'var(--text)' }">Rp {{ item.harga.toLocaleString('id-ID') }}</td>
            <td class="px-4 py-3" :style="{ color: 'var(--text-muted)' }">{{ item.satuan }}</td>
            <td class="px-4 py-3" :style="{ color: 'var(--text-muted)' }">{{ item.tanggal }}</td>
            <td class="px-4 py-3 text-xs" :style="{ color: 'var(--text-muted)' }">{{ item.sumber }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </PageContainer>
</template>
