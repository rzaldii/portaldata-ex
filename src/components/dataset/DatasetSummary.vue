<script setup lang="ts">
import type { SummaryStatistic } from '@/types'

defineProps<{
  statistics: SummaryStatistic[]
}>()
</script>

<template>
  <div class="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
    <div v-for="stat in statistics" :key="stat.label"
      class="flex min-h-[94px] flex-col items-center justify-center gap-1 rounded-xl border border-[#e5e5e5] bg-white p-5 dark:border-[#30363d] dark:bg-[#161b22]">
      <div class="font-display text-2xl leading-8 tracking-[-0.6px] text-[#0d1c2d] dark:text-slate-100">{{ stat.value }}</div>
      <div class="text-xs leading-4 uppercase tracking-[0.6px] text-[#0d1c2d] dark:text-slate-300">{{ stat.label }}</div>
    </div>
  </div>
</template>
