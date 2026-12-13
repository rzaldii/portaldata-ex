<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { ref, onMounted, computed } from 'vue'
import { categories as staticCategories } from '@/data/categories'
import HomeSearch from '@/components/home/HomeSearch.vue'
import HomeAnalytics from '@/components/home/HomeAnalytics.vue'
import HomeLatestDatasets from '@/components/home/HomeLatestDatasets.vue'
import HomeLatestInfographics from '@/components/home/HomeLatestInfographics.vue'
import { getSummaryStats, type SummaryStats } from '@/api/summary.api'
import { getDatasetCategories } from '@/api/dataset.api'

interface ApiCategory {
  id: number
  nama: string
  slug: string
  deskripsi?: string
}

interface MergedCategory {
  id: number
  nama: string
  slug: string
  image: string
  datasetCount: number
}

const apiCategories = ref<ApiCategory[]>([])
const summaryStats = ref<SummaryStats | null>(null)
const isLoading = ref(true)

async function fetchSummaryStats() {
  try {
    isLoading.value = true
    const [stats, categories] = await Promise.all([
      getSummaryStats(),
      getDatasetCategories()
    ])
    summaryStats.value = stats
    apiCategories.value = categories.data || []
  } catch (error) {
    console.error('Failed to fetch summary stats:', error)
    summaryStats.value = null
    apiCategories.value = []
  } finally {
    isLoading.value = false
  }
}

// Merge API categories with static categories to get images
const mergedCategories = computed<MergedCategory[]>(() => {
  const findStaticCategory = (name: string) =>
    staticCategories.find(category =>
      category.name.trim().toLocaleLowerCase('id-ID') === name.trim().toLocaleLowerCase('id-ID')
    )

  if (apiCategories.value.length > 0) {
    const seenIds = new Set<number>()
    return apiCategories.value
      .filter(category => {
        const id = Number(category.id)
        if (id === 29 || id === 34 || seenIds.has(id)) return false
        seenIds.add(id)
        return true
      })
      .map(category => {
        const staticCategory = findStaticCategory(category.nama)

        return {
          id: category.id,
          nama: category.nama,
          slug: category.slug,
          image: staticCategory?.image ?? '/images/categories/notes.png',
          datasetCount: staticCategory?.datasetCount ?? 0,
        }
      })
  }

  const seenIds = new Set<number>()
  return staticCategories
    .filter(category => {
      const id = Number(category.id)
      if (id === 29 || seenIds.has(id)) return false
      seenIds.add(id)
      return true
    })
    .map(category => ({
      id: Number(category.id),
      nama: category.name,
      slug: category.slug,
      image: category.image,
      datasetCount: category.datasetCount,
    }))
})

onMounted(fetchSummaryStats)

</script>

<template>
  <div class="home-page bg-[#f2f1ef] text-[#2d3340] mt-0 sm:mt-2">
    <section class="home-reveal home-reveal-1 px-4 pt-5 sm:px-6 xl:px-20">
      <div class="hero-panel relative mx-auto max-w-[1120px] overflow-hidden rounded-[24px]">
        <img src="/images/hero-bg.png" alt="" class="absolute inset-0 h-full w-full object-cover object-[center_65%]">
        <div class="hero-wash absolute inset-0" aria-hidden="true" />
        <div class="hero-content relative grid min-h-[282px] items-center gap-6 px-6 py-8 sm:px-10 lg:grid-cols-[minmax(0,562px)_460px] lg:gap-[18px] lg:py-0">
          <div class="hero-copy">
            <h1 class="font-display text-[40px] leading-[0.98] tracking-[-0.8px] text-[#102f38] sm:text-[54px]">
              Jelajahi Data
              <span class="block font-display italic text-[#225b5d]">Kabupaten Malang</span>
            </h1>
            <p class="mt-3 text-[15px] leading-[22px] text-[#425e61]">
              Temukan data publik berdasarkan kata kunci atau kategori.
            </p>
            <HomeSearch class="mt-[18px] max-w-[562px]" />
          </div>
          <HomeAnalytics :summary="summaryStats" :is-loading="isLoading" />
        </div>
      </div>
    </section>

    <section class="home-reveal home-reveal-2 px-4 pb-[30px] pt-[22px] sm:px-6 xl:px-20">
      <div class="mx-auto max-w-[1120px]">
        <div class="mb-[26px]">
          <div class="mb-3 flex items-center justify-between gap-3">
            <div>
              <h2 class="font-display text-[28px] leading-[33px] text-[#142c31]">Kategori Dataset</h2>
              <p class="mt-0.5 text-[13px] leading-[18px] text-[#53696c]">Jelajahi data berdasarkan kategori</p>
            </div>
            <RouterLink
              to="/dataset"
              class="hidden min-h-11 shrink-0 items-center gap-1.5 rounded-lg px-3 text-[13px] font-semibold text-[#0b665e] transition-colors hover:bg-white/70 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e84e20] sm:inline-flex"
            >
              Lihat semua dataset
              <svg class="h-3 w-3" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                <path d="M2 6h8M6.5 2.5 10 6l-3.5 3.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </RouterLink>
          </div>

          <div class="category-grid flex flex-wrap justify-center gap-3" role="list">
            <RouterLink
              v-for="(category, index) in mergedCategories"
              :key="category.id"
              :to="{ path: '/dataset', query: { category: category.id } }"
              class="category-card group flex h-[120px] min-w-0 flex-col items-center rounded-[14px] border border-[#dce7e3] bg-white px-[13px] pb-[9px] pt-[11px] text-center transition-colors hover:border-[#8cb8bb] hover:bg-[#fbfdfc] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e84e20]"
              role="listitem"
              :style="{ '--card-delay': `${Math.min(index * 35, 350)}ms` }"
            >
              <span
                class="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-[10px]"
                :class="['bg-[#e8f4ef]', 'bg-[#edf1f7]', 'bg-[#e8f4ef]', 'bg-[#f7eee3]', 'bg-[#eaf0f7]', 'bg-[#eaf0f7]'][index % 6]"
                aria-hidden="true"
              >
                <img
                  :src="category.image"
                  :alt="''"
                  class="h-[22px] w-[22px] object-contain"
                  loading="lazy"
                  decoding="async"
                />
              </span>
              <span class="mt-2 line-clamp-2 min-h-4 text-[13px] font-semibold leading-4 text-[#142c31]">
                {{ category.nama }}
              </span>
              <span class="mt-auto text-[11px] font-medium leading-[15px] text-[#53696c]">
                {{ category.datasetCount.toLocaleString('id-ID') }} Dataset
              </span>
            </RouterLink>
          </div>

          <div class="mt-4 text-center sm:hidden">
            <RouterLink to="/dataset" class="inline-flex min-h-11 items-center rounded-lg px-3 text-sm font-semibold text-[#0b665e] transition-colors hover:bg-white/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e84e20]">
              Lihat semua dataset
            </RouterLink>
          </div>
        </div>

        <HomeLatestDatasets />
        <HomeLatestInfographics />
      </div>
    </section>
  </div>
</template>

<style scoped>
.home-page {
  color-scheme: light;
  --font-display: 'DM Serif Display', Georgia, serif;
  --bg: #f2f1ef;
  --border: #dce7e3;
}

.hero-panel {
  min-height: 282px;
  background: #d7e9e8;
}

.home-reveal {
  animation: home-enter 520ms cubic-bezier(.2,.7,.25,1) both;
}
.home-reveal-2 { animation-delay: 100ms; }
.category-grid { gap: 12px; }
.category-card {
  flex: 0 0 calc((100% - 12px) / 2);
  animation: card-enter 440ms cubic-bezier(.2,.7,.25,1) both;
  animation-delay: var(--card-delay, 0ms);
}
@media (min-width: 640px) {
  .category-card { flex-basis: calc((100% - 24px) / 3); }
}
@media (min-width: 1024px) {
  .category-card { flex-basis: calc((100% - 48px) / 5); }
}
@keyframes home-enter {
  from { opacity: 0; transform: translateY(14px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes card-enter {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

.hero-wash {
  background: linear-gradient(90deg, rgba(248, 252, 251, 0.98) 0%, rgba(248, 252, 251, 0.95) 32%, rgba(245, 250, 249, 0.86) 52%, rgba(232, 243, 242, 0.68) 76%, rgba(220, 237, 236, 0.6) 100%);
}

@media (max-width: 1023px) {
  .hero-wash {
    background: linear-gradient(90deg, rgba(248, 252, 251, 0.98), rgba(232, 243, 242, 0.82));
  }
}

/* Reduced motion support */
@media (prefers-reduced-motion: reduce) {
  .home-reveal, .category-card { animation: none !important; }
  .home-page *,
  .home-page *::before,
  .home-page *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}

/* Focus visible for keyboard navigation */
.home-page :focus-visible {
  outline: 2px solid #e84e20;
  outline-offset: 2px;
}

/* High contrast mode support */
@media (prefers-contrast: more) {
  .home-page {
    --border: #2d3340;
    --text-secondary: #2d3340;
    --text-muted: #4e9090;
  }
}

/* Print styles */
@media print {
  .home-page .animate-pulse {
    animation: none;
  }
}

</style>
