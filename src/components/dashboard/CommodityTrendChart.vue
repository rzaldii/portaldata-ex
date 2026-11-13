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
  const textColor = isDark ? '#b3b2ab' : '#6b6b65'
  const borderColor = isDark ? '#2e323b' : '#e8e7e4'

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
      backgroundColor: isDark ? '#1c1f26' : '#ffffff',
      borderColor,
      textStyle: { color: textColor, fontSize: 12 },
    },
    legend: { textStyle: { color: textColor }, bottom: 0 },
    grid: { left: '3%', right: '4%', bottom: '15%', containLabel: true },
    color: ['#2d3340', '#4e9090', '#76abae', '#e84e20', '#9a9a95', '#c5c6cd'],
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
  <div class="rounded-xl border border-[#e8e7e4] bg-white p-5">
    <div class="mb-3 flex items-center justify-between">
      <h3 class="font-display text-lg text-[#2d3340]">Tren Harga</h3>
      <span class="rounded-md border border-[#e8e7e4] px-2 py-0.5 text-xs text-[#6b6b65]">Rp/kg</span>
    </div>
    <VChart :option="chartOption" autoresize style="height: 350px;" />
  </div>
</template>
