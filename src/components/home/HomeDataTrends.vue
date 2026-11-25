<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { trendingDatasets } from '@/data/homeDashboard'
import { datasets } from '@/data/datasets'
import { categories } from '@/data/categories'
import { agencies } from '@/data/agencies'

const trendItems = trendingDatasets.flatMap((trend) => {
  const dataset = datasets.find((item) => item.id === trend.datasetId)

  if (!dataset) return []

  const category = categories.find((item) => item.id === dataset.categoryId)
  const agency = agencies.find((item) => item.id === dataset.agencyId)

  return [{
    dataset,
    categoryName: category?.name ?? 'Tanpa kategori',
    categoryId: category?.id,
    agencyName: agency?.name ?? 'OPD tidak tersedia',
    views: trend.views,
  }]
})

function formatNumber(value: number): string {
  return value.toLocaleString('id-ID')
}
</script>

<template>
  <div class="overflow-hidden rounded-[10px] border border-[#e8e7e4] bg-white">
    <div class="flex items-center gap-2 border-b border-[#e8e7e4] px-3 py-2.5">
      <span class="flex h-[26px] w-[26px] items-center justify-center rounded-md bg-[#e84e20]">
        <svg class="h-[13px] w-[13px] text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" d="m3 17 6-6 4 4 8-9M15 6h6v6" />
        </svg>
      </span>
      <div>
        <h2 class="text-[13px] font-semibold leading-5 text-[#2d3340]">Top 5 Data Trends</h2>
        <p class="text-[11px] leading-4 text-[#4e9090]">Dataset paling sering dilihat</p>
      </div>
    </div>

    <RouterLink
      v-for="(item, index) in trendItems"
      :key="item.dataset.id"
      :to="`/dataset/${item.dataset.slug}`"
      class="group flex items-start gap-2.5 border-b border-[#f0efec] px-3 py-2.5 last:border-b-0 hover:bg-[#f8fbfb] focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#e84e20]"
    >
      <span
        class="mt-0.5 flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-[4px] text-[10px] font-bold"
        :class="index === 0 ? 'bg-[#e84e20] text-white' : 'bg-[#eef6f6] text-[#4e9090]'"
      >
        {{ index + 1 }}
      </span>
      <span class="min-w-0 flex-1">
        <span class="block truncate text-xs font-medium leading-4 text-[#2d3340] group-hover:text-[#4e9090]">
          {{ item.dataset.title }}
        </span>
        <RouterLink
          v-if="item.categoryId"
          :to="{ path: '/dataset', query: { category: item.categoryId } }"
          class="inline-block mt-0.5 truncate text-[11px] leading-4 text-[#4e9090] hover:underline"
          @click.stop
        >
          {{ item.categoryName }}
        </RouterLink>
        <span v-else class="mt-0.5 block truncate text-[11px] leading-4 text-[#4e9090]">
          {{ item.categoryName }}
        </span>
        <span class="mt-0.5 block truncate text-[10px] leading-[15px] text-[#9a9a95]">
          {{ item.agencyName }}
        </span>
      </span>
      <span class="shrink-0 pt-0.5 text-xs font-semibold leading-[18px] text-[#6b6b65]">
        {{ formatNumber(item.views) }}
      </span>
    </RouterLink>
  </div>
</template>
