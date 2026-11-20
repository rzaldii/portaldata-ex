<script setup lang="ts">
import { computed } from 'vue'
import VChart from 'vue-echarts'
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { LineChart } from 'echarts/charts'
import { TooltipComponent, GridComponent } from 'echarts/components'
import { useTheme } from '@/composables/useTheme'
import type { YearStats } from '@/api/chart.api'

use([CanvasRenderer, LineChart, TooltipComponent, GridComponent])

const props = defineProps<{
  data: YearStats[]
  title?: string
  filterLabel?: string
}>()

const { theme } = useTheme()

const isDark = computed(() => theme.value === 'dark')
const textColor = computed(() => (isDark.value ? '#b3b2ab' : '#6b6b65'))
const borderColor = computed(() => (isDark.value ? '#2e323b' : '#e8e7e4'))

const chartOption = computed(() => {
  const items = props.data

  return {
    tooltip: {
      trigger: 'axis' as const,
      backgroundColor: isDark.value ? '#1c1f26' : '#ffffff',
      borderColor: borderColor.value,
      textStyle: { color: textColor.value, fontSize: 12 },
    },
    grid: { left: '3%', right: '4%', bottom: '8%', containLabel: true },
    textStyle: { fontFamily: 'Inter, sans-serif' },
    xAxis: {
      type: 'category' as const,
      boundaryGap: false,
      data: items.map((item) => String(item.tahun)),
      axisLabel: { color: textColor.value, fontSize: 11 },
      axisLine: { lineStyle: { color: borderColor.value } },
    },
    yAxis: {
      type: 'value' as const,
      minInterval: 1,
      splitLine: { lineStyle: { color: borderColor.value } },
      axisLabel: { color: textColor.value, fontSize: 11 },
    },
    series: [
      {
        type: 'line' as const,
        data: items.map((item) => item.jumlah),
        smooth: true,
        symbolSize: 6,
        lineStyle: { width: 2, color: '#e84e20' },
        itemStyle: { color: '#e84e20' },
        areaStyle: { color: 'rgba(232, 78, 32, 0.12)' },
      },
    ],
  }
})
</script>

<template>
  <div class="rounded-xl border border-[#e8e7e4] bg-white p-5 dark:border-[#2e323b] dark:bg-[#1c1f26]">
    <div class="mb-3 flex flex-col gap-1">
      <div class="flex items-center justify-between gap-3">
        <h3 class="font-display text-lg text-[#2d3340] dark:text-[#e8e7e4]">
          {{ title || 'Tren Dataset per Tahun' }}
        </h3>
        <span class="rounded-md border border-[#e8e7e4] px-2 py-0.5 text-xs text-[#6b6b65] dark:border-[#2e323b] dark:text-[#b3b2ab]">
          jumlah dataset
        </span>
      </div>
      <p v-if="filterLabel" class="text-lg font-semibold text-primary-500">
        {{ filterLabel }}
      </p>
    </div>

    <VChart v-if="data.length > 0" :option="chartOption" autoresize style="height: 340px; width: 100%;" />
    <div v-else class="flex h-[340px] items-center justify-center text-sm text-[#9a9a95] dark:text-[#8a897f]">
      Belum ada data tahun.
    </div>
  </div>
</template>
