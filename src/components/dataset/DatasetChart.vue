<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import type { ChartConfig } from '@/types'
import VChart from 'vue-echarts'
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { BarChart, LineChart, PieChart } from 'echarts/charts'
import {
  TitleComponent,
  TooltipComponent,
  LegendComponent,
  GridComponent,
  DatasetComponent,
} from 'echarts/components'
import BaseSelect from '@/components/base/BaseSelect.vue'

use([
  CanvasRenderer,
  BarChart,
  LineChart,
  PieChart,
  TitleComponent,
  TooltipComponent,
  LegendComponent,
  GridComponent,
  DatasetComponent,
])

const props = defineProps<{
  rows: Record<string, string | number>[]
  chartConfig: ChartConfig
  title: string
}>()

const filterValues = ref<Record<string, string>>({})

// Initialize filter values
onMounted(() => {
  if (props.chartConfig.filterKeys) {
    for (const key of props.chartConfig.filterKeys) {
      filterValues.value[key] = ''
    }
  }
})

const filterOptions = computed(() => {
  const options: Record<string, { value: string; label: string }[]> = {}
  if (props.chartConfig.filterKeys) {
    for (const key of props.chartConfig.filterKeys) {
      const unique = [...new Set(props.rows.map(r => String(r[key])))]
      options[key] = [
        { value: '', label: `Semua ${key.charAt(0).toUpperCase() + key.slice(1)}` },
        ...unique.map(v => ({ value: v, label: v })),
      ]
    }
  }
  return options
})

const filteredRows = computed(() => {
  let result = [...props.rows]
  for (const [key, value] of Object.entries(filterValues.value)) {
    if (value) {
      result = result.filter(r => String(r[key]) === value)
    }
  }
  return result
})

const chartOption = computed(() => {
  const cfg = props.chartConfig
  const data = filteredRows.value
  const isDark = document.documentElement.classList.contains('dark')
  const textColor = isDark ? '#b1bac4' : '#495057'
  const borderColor = isDark ? '#30363d' : '#dee2e6'

  const baseOption = {
    tooltip: {
      trigger: 'axis' as const,
      backgroundColor: isDark ? '#1c2333' : '#ffffff',
      borderColor: borderColor,
      textStyle: { color: textColor, fontSize: 12 },
    },
    grid: { left: '3%', right: '4%', bottom: '10%', containLabel: true },
    textStyle: { fontFamily: 'Inter, sans-serif', color: textColor },
  }

  if (cfg.type === 'donut') {
    const xKey = cfg.xKey!
    const yKey = cfg.yKeys![0]
    return {
      ...baseOption,
      tooltip: { trigger: 'item' as const },
      series: [{
        type: 'pie',
        radius: ['45%', '70%'],
        avoidLabelOverlap: true,
        label: { color: textColor },
        data: data.map(r => ({ name: String(r[xKey]), value: r[yKey] })),
      }],
    }
  }

  const xData = [...new Set(data.map(r => String(r[cfg.xKey!])))]

  if (cfg.type === 'horizontal-bar') {
    const yKey = cfg.yKeys![0]
    const aggregated: Record<string, number> = {}
    for (const row of data) {
      const label = String(row[cfg.xKey!])
      aggregated[label] = (aggregated[label] || 0) + (row[yKey] as number)
    }
    const labels = Object.keys(aggregated)
    const values = Object.values(aggregated)
    return {
      ...baseOption,
      xAxis: { type: 'value' as const, splitLine: { lineStyle: { color: borderColor } }, axisLabel: { color: textColor } },
      yAxis: { type: 'category' as const, data: labels, axisLabel: { color: textColor } },
      series: [{
        type: 'bar',
        data: values,
        itemStyle: { color: '#a82145', borderRadius: [0, 4, 4, 0] },
        barMaxWidth: 28,
      }],
    }
  }

  const series = (cfg.yKeys || []).map((yKey: string, i: number) => {
    const seriesData = xData.map(x => {
      const match = data.find(r => String(r[cfg.xKey!]) === x)
      return match ? match[yKey] : 0
    })

    const base: Record<string, unknown> = {
      name: cfg.seriesNames?.[i] || yKey,
      data: seriesData,
      smooth: true,
    }

    switch (cfg.type) {
      case 'line':
        return { ...base, type: 'line', lineStyle: { width: 2 }, symbolSize: 6 }
      case 'area':
        return { ...base, type: 'line', areaStyle: { opacity: 0.15 }, lineStyle: { width: 2 }, symbolSize: 6 }
      case 'bar':
      case 'grouped-bar':
        return { ...base, type: 'bar', itemStyle: { borderRadius: [4, 4, 0, 0] }, barMaxWidth: 36 }
      default:
        return { ...base, type: 'bar' }
    }
  })

  return {
    ...baseOption,
    color: ['#a82145', '#df4d6d', '#f4a9b6', '#2b9348', '#c77f00', '#495057'],
    xAxis: {
      type: 'category' as const,
      data: xData,
      axisLabel: { color: textColor, fontSize: 11 },
      axisLine: { lineStyle: { color: borderColor } },
    },
    yAxis: {
      type: 'value' as const,
      name: cfg.unit,
      nameTextStyle: { color: textColor, fontSize: 11 },
      splitLine: { lineStyle: { color: borderColor } },
      axisLabel: { color: textColor, fontSize: 11 },
    },
    series,
  }
})
</script>

<template>
  <div>
    <!-- Filters -->
    <div v-if="chartConfig.filterKeys && chartConfig.filterKeys.length > 0" class="flex flex-wrap gap-3 mb-4">
      <div v-for="key in chartConfig.filterKeys" :key="key" class="w-48">
        <BaseSelect
          :model-value="filterValues[key] || ''"
          @update:model-value="filterValues[key] = $event"
          :options="filterOptions[key] || []"
        />
      </div>
    </div>

    <!-- Chart -->
    <div class="rounded-xl p-4" :style="{ border: '1px solid var(--border)', backgroundColor: 'var(--card-bg)' }">
      <VChart
        :option="chartOption"
        autoresize
        style="height: 400px; width: 100%;"
      />
      <p class="text-xs mt-3 text-center" style="color: var(--text-muted);">
        Sumber: {{ chartConfig.source }} &bull; Satuan: {{ chartConfig.unit }}
      </p>
    </div>
  </div>
</template>
