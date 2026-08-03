<script setup lang="ts">
import { computed } from 'vue'
import VChart from 'vue-echarts'
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { LineChart } from 'echarts/charts'
import { TooltipComponent, LegendComponent, GridComponent } from 'echarts/components'
import type { CommodityPrice } from '@/types'

use([CanvasRenderer, LineChart, TooltipComponent, LegendComponent, GridComponent])

const props = defineProps<{
  prices: CommodityPrice[]
  selectedKomoditas: string
}>()

const chartOption = computed(() => {
  const isDark = document.documentElement.classList.contains('dark')
  const textColor = isDark ? '#b1bac4' : '#495057'
  const borderColor = isDark ? '#30363d' : '#dee2e6'

  const dates = [...new Set(props.prices.map(p => p.tanggal))]
  const komoditasList = props.selectedKomoditas
    ? [props.selectedKomoditas]
    : [...new Set(props.prices.map(p => p.komoditas))]

  const series = komoditasList.map(k => ({
    name: k,
    type: 'line' as const,
    smooth: true,
    symbolSize: 5,
    lineStyle: { width: 2 },
    data: dates.map(d => {
      const match = props.prices.find(p => p.komoditas === k && p.tanggal === d)
      return match ? match.harga : null
    }),
  }))

  return {
    tooltip: {
      trigger: 'axis' as const,
      backgroundColor: isDark ? '#1c2333' : '#ffffff',
      borderColor,
      textStyle: { color: textColor, fontSize: 12 },
    },
    legend: { textStyle: { color: textColor }, bottom: 0 },
    grid: { left: '3%', right: '4%', bottom: '15%', containLabel: true },
    color: ['#a82145', '#df4d6d', '#2b9348', '#c77f00', '#495057', '#f4a9b6'],
    xAxis: {
      type: 'category' as const,
      data: dates,
      axisLabel: { color: textColor, fontSize: 10, rotate: 30 },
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
    series,
  }
})
</script>

<template>
  <div class="rounded-xl p-4" :style="{ border: '1px solid var(--border)', backgroundColor: 'var(--card-bg)' }">
    <h3 class="text-sm font-semibold mb-3" style="color: var(--text);">Tren Harga</h3>
    <VChart :option="chartOption" autoresize style="height: 350px;" />
  </div>
</template>
