<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { categories } from '@/data/categories'
import { homeStatistics } from '@/data/homeDashboard'
import HomeSearch from '@/components/home/HomeSearch.vue'
import HomeSummaryCard from '@/components/home/HomeSummaryCard.vue'
import HomeDataTrends from '@/components/home/HomeDataTrends.vue'

const homeCategories = categories.slice(0, 12)

function formatDatasetCount(value: number): string {
  return value.toLocaleString('id-ID')
}
</script>

<template>
  <div class="home-page bg-white text-[#2d3340] min-h-[calc(100dvh-52px)] flex flex-col">
    <section class="border-b border-[#e8e7e4] px-4 py-6 sm:px-6 flex-shrink-0">
      <div class="mx-auto max-w-[600px] text-center">
        <h1 class="font-display text-3xl leading-tight tracking-[-0.8px] sm:text-[40px]">
          Jelajahi Data Kabupaten Malang
        </h1>
        <p class="mt-2 text-[15px] text-[#6b6b65]">
          Temukan data publik berdasarkan kata kunci atau kategori.
        </p>
        <div class="mx-auto mt-6 max-w-[460px]">
          <HomeSearch />
        </div>
      </div>
    </section>

    <section class="border-b border-[#e8e7e4] px-4 py-5 sm:px-6 flex-1 overflow-auto">
      <div class="mx-auto grid max-w-[1200px] gap-4 lg:gap-6 lg:grid-cols-[minmax(0,1fr)_280px]">
        <div class="min-w-0">
          <div class="mb-4 flex items-center justify-between gap-3">
            <div>
              <h2 class="font-display text-[19px] leading-7">Kategori Dataset</h2>
              <p class="mt-0.5 text-xs text-[#4e9090]">Jelajahi data berdasarkan kategori</p>
            </div>
            <RouterLink
              to="/dataset"
              class="hidden shrink-0 items-center gap-1 text-[13px] font-semibold text-[#e84e20] hover:underline sm:inline-flex"
            >
              Lihat semua dataset
              <span aria-hidden="true">→</span>
            </RouterLink>
          </div>

          <div class="grid grid-cols-2 gap-2 sm:grid-cols-4">
            <RouterLink
              v-for="category in homeCategories"
              :key="category.id"
              :to="{ path: '/dataset', query: { category: category.id } }"
              class="group flex min-h-[100px] flex-col items-center justify-center gap-1.5 rounded-lg border border-[#e8e7e4] bg-white px-2 py-3 text-center transition-colors hover:border-[#4e9090] hover:bg-[#f8fbfb] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e84e20]"
            >
              <span class="flex h-[42px] w-[42px] items-center justify-center rounded-[10px] bg-[#eef6f6]">
                <img
                  :src="category.image"
                  :alt="category.name"
                  class="h-[22px] w-[22px] object-contain"
                >
              </span>
              <span class="line-clamp-2 min-h-[16px] text-[11px] font-semibold leading-4 text-[#2d3340]">
                {{ category.name }}
              </span>
              <span class="text-[10px] text-[#4e9090]">
                {{ formatDatasetCount(category.datasetCount) }} Dataset
              </span>
            </RouterLink>
          </div>

          <div class="mt-4 text-center sm:hidden">
            <RouterLink to="/dataset" class="text-xs font-semibold text-[#e84e20]">
              Lihat semua dataset →
            </RouterLink>
          </div>
        </div>

        <aside class="min-w-0">
          <div class="grid grid-cols-3 overflow-hidden rounded-lg border border-[#e8e7e4] bg-white">
            <HomeSummaryCard
              v-for="stat in [...homeStatistics].reverse()"
              :key="stat.id"
              :label="stat.label"
              :value="stat.value"
              :icon="stat.icon"
            />
          </div>
          <div class="mt-3">
            <HomeDataTrends />
          </div>
        </aside>
      </div>
    </section>
  </div>
</template>

<style scoped>
.home-page {
  color-scheme: light;
  --font-display: 'DM Serif Display', Georgia, serif;
  --bg: #ffffff;
  --bg-surface: #f8f9fa;
  --bg-surface-2: #f1f3f5;
  --text: #2d3340;
  --text-secondary: #6b6b65;
  --text-muted: #9a9a95;
  --border: #e8e7e4;
  --card-bg: #ffffff;
}
</style>
