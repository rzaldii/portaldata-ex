<script setup lang="ts">
import type { SummaryStatistic } from '@/types'

defineProps<{
  statistics: SummaryStatistic[]
}>()
</script>

<template>
  <div class="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
    <div v-for="stat in statistics" :key="stat.label"
      class="p-4 rounded-xl text-center flex flex-col items-center justify-center" :style="{
        backgroundColor: 'var(--bg-surface)',
        border: '1px solid var(--border)',
      }">
      <div class="text-lg font-bold text-primary-700">{{ stat.value }}</div>
      <div class="text-xs mt-1" style="color: var(--text-muted);">{{ stat.label }}</div>
    </div>
  </div>
</template>
