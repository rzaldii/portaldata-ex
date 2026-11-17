<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { trendingDatasets } from '@/data/homeDashboard'
import { datasets } from '@/data/datasets'
import { categories } from '@/data/categories'
import { agencies } from '@/data/agencies'

const trendItems = trendingDatasets.flatMap((trend) => {
  const dataset = datasets.find((item) => item.id === trend.datasetId)

  if (!dataset) return []

  const category = categories.find(
    (item) => item.id === dataset.categoryId,
  )

  const agency = agencies.find(
    (item) => item.id === dataset.agencyId,
  )

  return [
    {
      dataset,
      categoryName: category?.name ?? 'Tanpa kategori',
      agencyName: agency?.name ?? 'OPD tidak tersedia',
      views: trend.views,
    },
  ]
})

function formatNumber(value: number): string {
  return value.toLocaleString('id-ID')
}
</script>

<template>
  <div
    class="overflow-hidden rounded-2xl border border-white/70 bg-white/95 shadow-md backdrop-blur-sm"
  >
    <!-- Header -->
    <div class="border-b border-slate-100 px-4 py-4">
      <div class="flex items-start justify-between gap-3">
        <div>
          <div class="flex items-center gap-2">
            <div
              class="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-50 text-primary-700"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                stroke-width="2"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="m3 17 6-6 4 4 8-9"
                />
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M15 6h6v6"
                />
              </svg>
            </div>

            <h2 class="text-sm font-bold text-[#1a1a2e]">
              Top 5 Data Trends
            </h2>
          </div>

          <p class="ml-10 mt-0.5 text-xs text-slate-500">
            Dataset paling sering dilihat
          </p>
        </div>
      </div>
    </div>

    <!-- List -->
    <div>
      <RouterLink
        v-for="(item, index) in trendItems"
        :key="item.dataset.id"
        :to="`/dataset/${item.dataset.slug}`"
        class="group flex gap-3 border-b border-slate-100 px-4 py-3 transition-colors last:border-b-0 hover:bg-primary-50/70"
      >
        <!-- Ranking -->
        <div
          class="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold bg-primary-700 text-white"
        >
          {{ index + 1 }}
        </div>

        <!-- Data -->
        <div class="min-w-0 flex-1">
          <div class="flex items-start justify-between gap-2">
            <h3
              class="line-clamp-2 text-xs font-semibold leading-relaxed text-[#1a1a2e] transition-colors group-hover:text-primary-700"
            >
              {{ item.dataset.title }}
            </h3>

            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-300 transition-all group-hover:translate-x-0.5 group-hover:text-primary-700"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              stroke-width="2"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="m9 18 6-6-6-6"
              />
            </svg>
          </div>

          <p class="mt-1 line-clamp-1 text-[10px] text-slate-500">
            {{ item.categoryName }}
          </p>

          <div
            class="mt-1.5 flex items-center justify-between gap-3 text-[10px]"
          >
            <span class="truncate text-slate-400">
              {{ item.agencyName }}
            </span>

            <span
              class="flex shrink-0 items-center gap-1 font-medium text-slate-500"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="h-3 w-3"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                stroke-width="2"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M2.25 12s3.75-6 9.75-6 9.75 6 9.75 6-3.75 6-9.75 6S2.25 12 2.25 12Z"
                />
                <circle
                  cx="12"
                  cy="12"
                  r="2.5"
                />
              </svg>

              {{ formatNumber(item.views) }}
            </span>
          </div>
        </div>
      </RouterLink>
    </div>
  </div>
</template>