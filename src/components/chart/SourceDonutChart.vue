<script setup lang="ts">
import { computed } from 'vue'
import VChart from 'vue-echarts'
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { PieChart } from 'echarts/charts'
import { TooltipComponent, LegendComponent } from 'echarts/components'
import { useTheme } from '@/composables/useTheme'
import type { SourceStats } from '@/api/chart.api'

use([CanvasRenderer, PieChart, TooltipComponent, LegendComponent])

const props = defineProps<{
  data: SourceStats[]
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
      trigger: 'item' as const,
      backgroundColor: isDark.value ? '#1c1f26' : '#ffffff',
      borderColor: borderColor.value,
      textStyle: { color: textColor.value, fontSize: 12 },
    },
    legend: {
      bottom: 0,
      type: 'scroll' as const,
      textStyle: { color: textColor.value, fontSize: 11 },
      pageIconColor: textColor.value,
      pageTextStyle: { color: textColor.value },
    },
    color: ['#4e9090', '#e84e20', '#76abae', '#2b9348', '#c77f00', '#495057', '#9a9a95'],
    textStyle: { fontFamily: 'Inter, sans-serif' },
    series: [
      {
        type: 'pie' as const,
        radius: ['45%', '70%'],
        center: ['50%', '45%'],
        avoidLabelOverlap: true,
        itemStyle: { borderColor: isDark.value ? '#1c1f26' : '#ffffff', borderWidth: 2 },
        label: { color: textColor.value, fontSize: 11 },
        data: items.map((item) => ({ name: item.sumberData, value: item.jumlah })),
      },
    ],
  }
})
</script>

<template>
  <div class="rounded-xl border border-[#e8e7e4] bg-white p-5 dark:border-[#2e323b] dark:bg-[#1c1f26]">
    <div class="mb-3 flex items-center justify-between gap-3">
      <div>
        <h3 class="font-display text-lg text-[#2d3340] dark:text-[#e8e7e4]">
          {{ title || 'Distribusi Sumber Data' }}
        </h3>
        <p v-if="filterLabel" class="text-[11px] leading-none mt-0.5 text-[#9a9a95] dark:text-[#8a897f]">
          {{ filterLabel }}
        </p>
      </div>
      <span class="rounded-md border border-[#e8e7e4] px-2 py-0.5 text-xs text-[#6b6b65] dark:border-[#2e323b] dark:text-[#b3b2ab]">
        jumlah dataset
      </span>
    </div>

    <VChart v-if="data.length > 0" :option="chartOption" autoresize style="height: 340px; width: 100%;" />
    <div v-else class="flex h-[340px] items-center justify-center text-sm text-[#9a9a95] dark:text-[#8a897f]">
      Belum ada data sumber.
    </div>
  </div>
</template>
