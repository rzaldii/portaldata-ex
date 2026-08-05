<script setup lang="ts">
import type { Dashboard } from '@/types'
import BaseCard from '@/components/base/BaseCard.vue'
import { dashboards } from '@/data/dashboards'

defineProps<{
  dashboard: Dashboard
}>()

function getDashboardImage(id: string): string {
  return dashboards.find(c => c.id === id)?.imageUrl || '/images/dashboards/sebaran-umkm.png'
}
</script>

<template>
  <RouterLink :to="dashboard.route">
    <BaseCard hoverable clickable>
      <div class="h-30 sm:h-48 md:h-80 rounded-t-xl flex items-center justify-center overflow-hidden">
        <img :src="getDashboardImage(dashboard.id)" :alt="dashboard.title" class="w-full h-full object-cover rounded-t-xl" /> 
      </div>
      <div class="px-3 py-3 sm:px-4 sm:py-4">
        <h2 class="text-md md:text-lg font-semibold mb-2" style="color: var(--text);">{{ dashboard.title }}</h2>
        <p class="text-xs md:text-sm mb-3" style="color: var(--text-secondary);">{{ dashboard.description }}</p>
        <div class="flex flex-col space-y-2 md:flex-row md:items-center md:justify-between">
          <span class="text-xs md:text-sm" style="color: var(--text-muted);">{{ dashboard.indicatorCount }} indikator</span>
          <span class="inline-flex items-center gap-1 text-xs md:text-sm font-medium text-primary-700">
            Buka Dashboard
            <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </span>
        </div>
      </div>
    </BaseCard>
  </RouterLink>
</template>
