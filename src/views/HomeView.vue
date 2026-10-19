<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { categories } from '@/data/categories'
import { homeStatistics } from '@/data/homeDashboard'
import HomeSearch from '@/components/home/HomeSearch.vue'
import HomeSummaryCard from '@/components/home/HomeSummaryCard.vue'
import HomeDataTrends from '@/components/home/HomeDataTrends.vue'

function formatDatasetCount(value: number): string {
  return value.toLocaleString('id-ID')
}
</script>

<template>
  <div class="home-page">
    <section
      class="relative min-h-[calc(100vh-4rem)] bg-cover bg-center bg-no-repeat"
      :style="{
        backgroundImage: `url('/images/hero-bg.png')`,
      }"
    >
      <!-- Very subtle readability overlay -->
      <div
        class="pointer-events-none absolute inset-0 bg-white/5"
      />

      <div
        class="relative mx-auto max-w-[1400px] px-4 py-5 sm:px-6 md:py-6 lg:px-12"
      >
        <!-- Compact Heading -->
        <div class="mb-5 flex items-center justify-center">
          <div
            class="inline-block px-5 py-3 text-center"
          >
            <h1
              class="text-xl font-bold tracking-tight text-[#1a1a2e] md:text-3xl sm:text-2xl"
            >
              Jelajahi Data Kabupaten Malang
            </h1>

            <p class="mt-1 md:mt-2 text-xs text-slate-600 sm:text-sm">
              Temukan data publik berdasarkan kata kunci atau kategori.
            </p>
          </div>
        </div>

        <!-- Dashboard Layout --> 
        <div
          class="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,2fr)_minmax(500px,0.9fr)] mb-8"
        >
          <!-- LEFT -->
          <div class="min-w-0">
            <!-- Search -->
            <HomeSearch />

            <!-- Category -->
            <div class="mt-5">
              <div class="mb-3 flex items-end justify-between gap-4">
                <div>
                  <h2
                    class="text-base font-bold text-[#1a1a2e] sm:text-lg"
                  >
                    Kategori Dataset
                  </h2>

                  <p class="mt-0.5 text-xs text-slate-600">
                    Jelajahi data berdasarkan kategori
                  </p>
                </div>

                <RouterLink
                  to="/dataset"
                  class="hidden text-xs font-semibold text-primary-700 transition-colors hover:text-primary-800 sm:inline-flex"
                >
                  Lihat semua dataset →
                </RouterLink>
              </div>

              <div
                class="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4"
              >
                <RouterLink
                  v-for="category in categories"
                  :key="category.id"
                  :to="{
                    path: '/dataset',
                    query: {
                      category: category.slug,
                    },
                  }"
                  class="group"
                >
                  <div
                    class="flex min-h-[116px] h-full flex-col items-center justify-center rounded-2xl border border-white/70 bg-white/93 px-2 py-3 text-center shadow-sm backdrop-blur-sm transition-all duration-200 group-hover:-translate-y-1 group-hover:border-primary-700 group-hover:shadow-lg"
                  >
                    <div
                      class="mb-2 flex h-10 w-10 items-center justify-center"
                    >
                      <img
                        :src="category.image"
                        :alt="category.name"
                        class="max-h-full max-w-full object-contain transition-transform duration-200 group-hover:scale-105"
                      >
                    </div>

                    <h3
                      class="line-clamp-2 min-h-[32px] text-[11px] font-semibold leading-4 text-[#1a1a2e] transition-colors group-hover:text-primary-700 sm:text-xs"
                    >
                      {{ category.name }}
                    </h3>

                    <p
                      class="mt-1 text-[10px] font-medium text-primary-700"
                    >
                      {{ formatDatasetCount(category.datasetCount) }}
                      Dataset
                    </p>
                  </div>
                </RouterLink>
              </div>

              <div class="mt-4 text-center sm:hidden">
                <RouterLink
                  to="/dataset"
                  class="text-xs font-semibold text-primary-700"
                >
                  Lihat semua dataset →
                </RouterLink>
              </div>
            </div>
          </div>

          <!-- RIGHT -->
          <aside class="min-w-0">
            <!-- Summary -->
            <div
              class="grid grid-cols-1 gap-2.5 sm:grid-cols-3 xl:grid-cols-3"
            >
              <HomeSummaryCard
                v-for="stat in homeStatistics"
                :key="stat.id"
                :label="stat.label"
                :value="stat.value"
                :icon="stat.icon"
              />
            </div>

            <!-- Trends -->
            <div class="mt-3">
              <HomeDataTrends />
            </div>
          </aside>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.home-page {
  color-scheme: light;

  /*
   * Homepage selalu memakai light theme.
   * Variable ini hanya berlaku pada subtree homepage dan
   * tidak mengubah theme preference global.
   */
  --bg: #ffffff;
  --bg-surface: #f8f9fa;
  --bg-surface-2: #f1f3f5;
  --text: #1a1a2e;
  --text-secondary: #495057;
  --text-muted: #868e96;
  --border: #dee2e6;
  --card-bg: #ffffff;
}
</style>