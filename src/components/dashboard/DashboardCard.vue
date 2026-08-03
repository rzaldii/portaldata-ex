<script setup lang="ts">
import type { Dashboard } from '@/types'
import BaseCard from '@/components/base/BaseCard.vue'

defineProps<{
  dashboard: Dashboard
}>()
</script>

<template>
  <RouterLink :to="dashboard.route">
    <BaseCard hoverable clickable>
      <div
        class="h-44 rounded-lg flex items-center justify-center mb-4"
        :style="{ backgroundColor: 'var(--bg-surface-2)' }"
      >
        <svg xmlns="http://www.w3.org/2000/svg" class="w-14 h-14" style="color: var(--text-muted);" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1">
          <path stroke-linecap="round" stroke-linejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      </div>
      <h2 class="text-lg font-semibold mb-2" style="color: var(--text);">{{ dashboard.title }}</h2>
      <p class="text-sm mb-3" style="color: var(--text-secondary);">{{ dashboard.description }}</p>
      <div class="flex items-center justify-between">
        <span class="text-xs" style="color: var(--text-muted);">{{ dashboard.indicatorCount }} indikator</span>
        <span class="inline-flex items-center gap-1 text-sm font-medium text-primary-700">
          Buka Dashboard
          <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </span>
      </div>
    </BaseCard>
  </RouterLink>
</template>
